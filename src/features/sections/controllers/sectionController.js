const mongoose = require('mongoose');
const Section = require('../models/sectionModel');
const Category = require('../../categories/models/categoryModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl, getRelativeImagePath, deleteImageFile } = require('../../../utils/imageUrl');
const { presentTexts, readPair } = require('../../../../utils/localize');
const { applyActiveListFilter, parseActiveBody, shouldHideInactive, isInactiveDoc } = require('../../../utils/activeFilter');
const { firstQueryId } = require('../../../utils/queryId');
const { ensureDefaultSections } = require('../sectionService');
const {
    applyPlaceFilter,
    placeConditions,
    resolvePlaceQuery,
    formatPlaceRef,
    resolvePlaceFields,
} = require('../../../utils/placeFilter');

const formatCategory = (doc, req) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    obj.image = getImageUrl(obj.image);
    if (obj.section && typeof obj.section === 'object') {
        obj.section = formatSection(obj.section, req, { includeCategories: false });
    }
    presentTexts(obj, ['name'], req);
    return obj;
};

const formatSection = (doc, req, { includeCategories = true } = {}) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    obj.image = obj.image ? getImageUrl(obj.image) : '';
    if (includeCategories && Array.isArray(obj.categories)) {
        obj.categories = obj.categories.map((category) => formatCategory(category, req));
        obj.categoriesCount = obj.categories.length;
    } else if (obj.categoriesCount === undefined) {
        obj.categoriesCount = Array.isArray(obj.categories) ? obj.categories.length : 0;
        if (!includeCategories) delete obj.categories;
    }
    obj.city = formatPlaceRef(obj.city);
    obj.region = formatPlaceRef(obj.region);
    presentTexts(obj, ['name'], req);
    return obj;
};

const categoryPopulateMatch = (req) => {
    if (shouldHideInactive(req)) return { active: { $ne: false } };
    return {};
};

const loadSectionCategories = async (sectionIds, req) => {
    const filter = { section: { $in: sectionIds } };
    applyActiveListFilter(filter, req);
    const categories = await Category.find(filter).sort({ createdAt: -1 });
    const grouped = new Map(sectionIds.map((id) => [String(id), []]));
    categories.forEach((category) => {
        const key = String(category.section);
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key).push(category);
    });
    return grouped;
};

exports.getAll = async (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            results: 0,
            data: { sections: [] },
            dbConnected: false,
        });
    }

    await ensureDefaultSections();

    const filter = {};
    applyActiveListFilter(filter, req);
    try {
        const place = await resolvePlaceQuery(req);
        applyPlaceFilter(filter, placeConditions(place));
    } catch (err) {
        return next(err);
    }
    const rawSections = await Section.find(filter)
        .populate('city', 'name nameAr')
        .populate('region', 'name nameAr')
        .sort({ order: 1, createdAt: 1 });
    const grouped = await loadSectionCategories(rawSections.map((section) => section._id), req);

    const sections = rawSections.map((section) => {
        const formatted = formatSection(section, req, { includeCategories: false });
        const categories = (grouped.get(String(section._id)) || []).map((category) => formatCategory(category, req));
        formatted.categories = categories;
        formatted.categoriesCount = categories.length;
        return formatted;
    });

    SuccessResponse.ok(res, {
        results: sections.length,
        data: { sections },
    });
};

exports.getOne = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidSectionId', 400));
    }

    await ensureDefaultSections();

    const section = await Section.findById(req.params.id)
        .populate('city', 'name nameAr')
        .populate('region', 'name nameAr');
    if (!section || (shouldHideInactive(req) && isInactiveDoc(section))) {
        return next(new APIError('errors.sectionNotFound', 404));
    }

    const grouped = await loadSectionCategories([section._id], req);
    const formatted = formatSection(section, req, { includeCategories: false });
    formatted.categories = (grouped.get(String(section._id)) || []).map((category) => formatCategory(category, req));
    formatted.categoriesCount = formatted.categories.length;

    SuccessResponse.ok(res, {
        data: { section: formatted },
    });
};

exports.create = async (req, res, next) => {
    const { en: name, ar: nameAr } = readPair(req.body, 'name');
    if (!name) {
        return next(new APIError('validation.nameRequired', 400));
    }

    let image = '';
    if (req.file) {
        image = `sections/${req.file.filename}`;
    } else if (req.body.image) {
        image = getRelativeImagePath(String(req.body.image).trim());
    }

    let place;
    try {
        place = await resolvePlaceFields(req.body);
    } catch (err) {
        return next(err);
    }

    const section = await Section.create({
        name,
        nameAr,
        image,
        order: req.body.order !== undefined ? Number(req.body.order) : 0,
        active: parseActiveBody(req.body.active, true),
        city: place.city,
        region: place.region,
    });

    const populated = await Section.findById(section._id)
        .populate('city', 'name nameAr')
        .populate('region', 'name nameAr');

    SuccessResponse.created(res, {
        message: req.t ? req.t('messages.sectionCreated') : 'Section created successfully.',
        data: { section: formatSection(populated, req, { includeCategories: false }) },
    });
};

exports.update = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidSectionId', 400));
    }

    const section = await Section.findById(req.params.id);
    if (!section) {
        return next(new APIError('errors.sectionNotFound', 404));
    }

    if (req.body.name !== undefined || req.body.nameEn !== undefined) {
        const trimmedName = readPair(req.body, 'name').en;
        if (!trimmedName) {
            return next(new APIError('validation.nameRequired', 400));
        }
        section.name = trimmedName;
    }
    if (req.body.nameAr !== undefined) {
        section.nameAr = readPair(req.body, 'name').ar;
    }

    if (req.file) {
        deleteImageFile(section.image);
        section.image = `sections/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
        const nextImage = String(req.body.image || '').trim();
        if (!nextImage) {
            deleteImageFile(section.image);
            section.image = '';
        } else {
            const newRelative = getRelativeImagePath(nextImage);
            if (section.image !== newRelative) {
                deleteImageFile(section.image);
                section.image = newRelative;
            }
        }
    }

    if (req.body.active !== undefined) {
        section.active = parseActiveBody(req.body.active, section.active !== false);
    }
    if (req.body.order !== undefined) {
        section.order = Number(req.body.order) || 0;
    }

    if (req.body.city !== undefined || req.body.region !== undefined) {
        try {
            const place = await resolvePlaceFields(req.body, {
                city: section.city,
                region: section.region,
            });
            section.city = place.city;
            section.region = place.region;
        } catch (err) {
            return next(err);
        }
    }

    await section.save();

    const populated = await Section.findById(section._id)
        .populate('city', 'name nameAr')
        .populate('region', 'name nameAr');

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.sectionUpdated') : 'Section updated successfully.',
        data: { section: formatSection(populated, req, { includeCategories: false }) },
    });
};

exports.remove = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidSectionId', 400));
    }

    const section = await Section.findById(req.params.id);
    if (!section) {
        return next(new APIError('errors.sectionNotFound', 404));
    }

    const linkedCount = await Category.countDocuments({ section: section._id });
    if (linkedCount > 0) {
        return next(new APIError('errors.sectionHasCategories', 400));
    }

    deleteImageFile(section.image);
    await section.deleteOne();

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.sectionDeleted') : 'Section deleted successfully.',
    });
};

exports.resolveSectionId = async (rawId, { required = false } = {}) => {
    const sectionId = firstQueryId(rawId);
    if (!sectionId) {
        if (required) {
            const error = new APIError('validation.sectionRequired', 400);
            throw error;
        }
        return null;
    }
    if (!mongoose.Types.ObjectId.isValid(sectionId)) {
        throw new APIError('errors.invalidSectionId', 400);
    }
    const section = await Section.findById(sectionId);
    if (!section) {
        throw new APIError('errors.sectionNotFound', 400);
    }
    return section;
};

exports.formatSection = formatSection;
exports.formatCategory = formatCategory;
exports.categoryPopulateMatch = categoryPopulateMatch;
