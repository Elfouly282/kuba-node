const mongoose = require('mongoose');
const Category = require('../models/categoryModel');
const Section = require('../../sections/models/sectionModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl, getRelativeImagePath, deleteImageFile } = require('../../../utils/imageUrl');
const { presentTexts, readPair } = require('../../../../utils/localize');
const { applyActiveListFilter, parseActiveBody, shouldHideInactive, isInactiveDoc } = require('../../../utils/activeFilter');
const { firstQueryId } = require('../../../utils/queryId');
const { ensureDefaultSections } = require('../../sections/sectionService');
const { resolveSectionId } = require('../../sections/controllers/sectionController');
const { applyPlaceFilter, placeConditions, resolvePlaceQuery } = require('../../../utils/placeFilter');

const formatSectionRef = (section, req) => {
    if (!section) return null;
    if (typeof section !== 'object') return section;
    const obj = typeof section.toJSON === 'function' ? section.toJSON() : { ...section };
    obj.image = obj.image ? getImageUrl(obj.image) : '';
    presentTexts(obj, ['name'], req);
    return obj;
};

const formatCategory = (doc, req) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    obj.image = getImageUrl(obj.image);
    if (obj.section && typeof obj.section === 'object') {
        obj.section = formatSectionRef(obj.section, req);
    }
    presentTexts(obj, ['name'], req);
    return obj;
};

const applySectionFilter = async (filter, req) => {
    const sectionId = firstQueryId(req.query.section, req.query.sectionId);
    if (!sectionId) return filter;
    if (!mongoose.Types.ObjectId.isValid(sectionId)) {
        const error = new APIError('errors.invalidSectionId', 400);
        throw error;
    }

    const section = await Section.findById(sectionId);
    if (!section || (shouldHideInactive(req) && isInactiveDoc(section))) {
        filter.section = { $in: [] };
        return filter;
    }

    filter.section = section._id;
    return filter;
};

const applyPlaceSectionFilter = async (filter, req) => {
    const place = await resolvePlaceQuery(req);
    if (!place.cityId && !place.regionId) return filter;

    const sectionFilter = {};
    applyPlaceFilter(sectionFilter, placeConditions(place));
    const visibleIds = await Section.find(sectionFilter).distinct('_id');
    filter.$and = [...(filter.$and || []), {
        $or: [
            { section: { $in: visibleIds } },
            { section: null },
            { section: { $exists: false } },
        ],
    }];
    return filter;
};

const hideInactiveSectionCategories = async (filter, req) => {
    if (!shouldHideInactive(req)) return filter;
    const inactiveSections = await Section.find({ active: false }).select('_id');
    if (!inactiveSections.length) return filter;
    const inactiveIds = inactiveSections.map((section) => section._id);
    if (filter.section) {
        filter.$and = [...(filter.$and || []), { section: { $nin: inactiveIds } }];
        return filter;
    }
    filter.section = { $nin: inactiveIds };
    return filter;
};

exports.getAll = async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return SuccessResponse.ok(res, {
                results: 0,
                data: { categories: [] },
                dbConnected: false,
            });
        }

        await ensureDefaultSections();

        const filter = {};
        applyActiveListFilter(filter, req);
        await applySectionFilter(filter, req);
        await hideInactiveSectionCategories(filter, req);
        await applyPlaceSectionFilter(filter, req);

        const rawCategories = await Category.find(filter)
            .populate('section', 'name nameAr image active order city region')
            .sort({ createdAt: -1 });
        const categories = rawCategories.map((category) => formatCategory(category, req));

        SuccessResponse.ok(res, {
            results: categories.length,
            data: { categories },
        });
    } catch (err) {
        next(err);
    }
};

exports.getOne = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCategoryId', 400));
    }

    const category = await Category.findById(req.params.id).populate('section', 'name nameAr image active order');
    if (!category || (shouldHideInactive(req) && isInactiveDoc(category))) {
        return next(new APIError('errors.categoryNotFound', 404));
    }
    if (shouldHideInactive(req) && category.section && isInactiveDoc(category.section)) {
        return next(new APIError('errors.categoryNotFound', 404));
    }

    SuccessResponse.ok(res, {
        data: { category: formatCategory(category, req) },
    });
};

exports.create = async (req, res, next) => {
    try {
        const { en: name, ar: nameAr } = readPair(req.body, 'name');
        if (!name) {
            return next(new APIError('validation.nameRequired', 400));
        }

        let image = null;
        if (req.file) {
            image = `categories/${req.file.filename}`;
        } else if (req.body.image) {
            image = getRelativeImagePath(req.body.image.trim());
        }

        if (!image) {
            return next(new APIError('errors.imageRequired', 400));
        }

        await ensureDefaultSections();
        const section = await resolveSectionId(req.body.section || req.body.sectionId, { required: true });

        const category = await Category.create({
            name,
            nameAr,
            image,
            section: section._id,
            active: parseActiveBody(req.body.active, true),
        });

        const populated = await Category.findById(category._id).populate('section', 'name nameAr image active order');

        SuccessResponse.created(res, {
            message: req.t ? req.t('messages.categoryCreated') : 'Category created successfully.',
            data: { category: formatCategory(populated, req) },
        });
    } catch (err) {
        next(err);
    }
};

exports.update = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return next(new APIError('errors.invalidCategoryId', 400));
        }

        const category = await Category.findById(req.params.id);
        if (!category) {
            return next(new APIError('errors.categoryNotFound', 404));
        }

        if (req.body.name !== undefined || req.body.nameEn !== undefined) {
            const trimmedName = readPair(req.body, 'name').en;
            if (!trimmedName) {
                return next(new APIError('validation.nameRequired', 400));
            }
            category.name = trimmedName;
        }
        if (req.body.nameAr !== undefined) {
            category.nameAr = readPair(req.body, 'name').ar;
        }

        if (req.file) {
            deleteImageFile(category.image);
            category.image = `categories/${req.file.filename}`;
        } else if (req.body.image !== undefined && req.body.image.trim() !== '') {
            const newRelative = getRelativeImagePath(req.body.image.trim());
            if (category.image !== newRelative) {
                deleteImageFile(category.image);
                category.image = newRelative;
            }
        }

        if (req.body.active !== undefined) {
            category.active = parseActiveBody(req.body.active, category.active !== false);
        }

        if (req.body.section !== undefined || req.body.sectionId !== undefined) {
            const section = await resolveSectionId(req.body.section || req.body.sectionId, { required: true });
            category.section = section._id;
        }

        await category.save();
        const populated = await Category.findById(category._id).populate('section', 'name nameAr image active order');

        SuccessResponse.ok(res, {
            message: req.t ? req.t('messages.categoryUpdated') : 'Category updated successfully.',
            data: { category: formatCategory(populated, req) },
        });
    } catch (err) {
        next(err);
    }
};

exports.remove = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCategoryId', 400));
    }

    const category = await Category.findById(req.params.id);
    if (!category) {
        return next(new APIError('errors.categoryNotFound', 404));
    }

    deleteImageFile(category.image);
    await category.deleteOne();

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.categoryDeleted') : 'Category deleted successfully.',
    });
};

exports.formatCategory = formatCategory;
exports.deleteImageFile = deleteImageFile;
