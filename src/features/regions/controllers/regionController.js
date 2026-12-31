const mongoose = require('mongoose');
const Region = require('../models/regionModel');
const City = require('../../cities/models/cityModel');
const Country = require('../../countries/models/countryModel');
const { ensureDefaultCountry } = require('../../countries/countryService');
const Banner = require('../../banners/models/bannerModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Category = require('../../categories/models/categoryModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl, getRelativeImagePath, deleteImageFile } = require('../../../utils/imageUrl');
const { isPointInPolygon, getPolygonBoundingBox } = require('../../../utils/geospatial');
const { attachDetailsHtml } = require('../../advertisements/presentDetails');
const { attachHasRooms } = require('../../advertisements/hasRooms');
const { firstQueryId } = require('../../../utils/queryId');
const { applyActiveListFilter, shouldHideInactive, isInactiveDoc } = require('../../../utils/activeFilter');
const { queryBanners } = require('../../banners/controllers/bannerController');
const { formatBannerLink } = require('../../banners/bannerLink');
const { applyPlaceFilter, placeConditions } = require('../../../utils/placeFilter');
const Section = require('../../sections/models/sectionModel');

const parsePoints = (raw) => {
    if (!raw) return [];
    let arr = raw;
    if (typeof raw === 'string') {
        try {
            arr = JSON.parse(raw);
        } catch (_) {
            return [];
        }
    }
    if (!Array.isArray(arr)) return [];
    return arr
        .map((p) => {
            const lat = p.latitude !== undefined ? Number(p.latitude) : Number(p.lat || p[0]);
            const lng = p.longitude !== undefined ? Number(p.longitude) : Number(p.lng || p[1]);
            if (!isNaN(lat) && !isNaN(lng)) {
                return { latitude: Number(lat.toFixed(6)), longitude: Number(lng.toFixed(6)) };
            }
            return null;
        })
        .filter(Boolean);
};

const syncAdvertisementsInZone = async (regionDoc) => {
    if (!regionDoc || !Array.isArray(regionDoc.points) || regionDoc.points.length < 3) return 0;
    const bbox = getPolygonBoundingBox(regionDoc.points);
    if (!bbox) return 0;

    const candidateAds = await Advertisement.find({
        latitude: { $gte: bbox.minLat, $lte: bbox.maxLat },
        longitude: { $gte: bbox.minLng, $lte: bbox.maxLng },
    });

    const matchingAdIds = [];
    for (const ad of candidateAds) {
        if (isPointInPolygon({ latitude: ad.latitude, longitude: ad.longitude }, regionDoc.points)) {
            matchingAdIds.push(ad._id);
        }
    }

    if (matchingAdIds.length > 0) {
        await Advertisement.updateMany(
            { _id: { $in: matchingAdIds } },
            { $set: { region: regionDoc._id } }
        );
    }
    return matchingAdIds.length;
};

const formatRegion = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    obj.image = getImageUrl(obj.image);
    if (obj.city && typeof obj.city === 'object') {
        if (obj.city.image) obj.city.image = getImageUrl(obj.city.image);
        if (obj.city.country && typeof obj.city.country === 'object' && obj.city.country.image) {
            obj.city.country.image = getImageUrl(obj.city.country.image);
        }
    }
    obj.points = Array.isArray(obj.points) ? obj.points : [];
    obj.color = obj.color || '#2D4F2E';
    return obj;
};

const formatBanner = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
    const link = formatBannerLink(obj);
    return {
        id: (obj._id || obj.id).toString(),
        image: getImageUrl(obj.image),
        position: obj.position || 'top',
        linkType: link.linkType,
        advertisementId: link.advertisementId,
        targetPage: link.targetPage,
        clickable: link.clickable,
        city: obj.city ? (obj.city._id || obj.city).toString() : null,
        region: obj.region ? (obj.region._id || obj.region).toString() : null,
    };
};

const bannerPositionConditions = (req) => {
    if (!req.query.position) return [];
    const pos = req.query.position.toString().toLowerCase().trim();
    if (!['top', 'center', 'bottom'].includes(pos)) return [];
    if (pos === 'top') {
        return [{
            $or: [{ position: 'top' }, { position: null }, { position: { $exists: false } }],
        }];
    }
    return [{ position: pos }];
};

const formatCategories = (docs) => docs.map((c) => {
    const obj = c.toJSON();
    obj.image = getImageUrl(obj.image);
    if (obj.section && typeof obj.section === 'object' && obj.section.image) {
        obj.section.image = getImageUrl(obj.section.image);
    }
    return obj;
});

exports.getAllScreenData = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            data: {
                city: null,
                region: null,
                regions: [],
                banners: [],
                chalets: [],
                advertisements: [],
                categories: [],
            },
            dbConnected: false,
        });
    }

    const bannerConditions = bannerPositionConditions(req);
    const rawBanners = await queryBanners(req, bannerConditions.length ? { $and: bannerConditions } : {});

    await ensureDefaultCountry();
    const inactiveCountryIds = await Country.find({ active: false }).distinct('_id');
    const inactiveCityIds = await City.find({
        $or: [
            { active: false },
            ...(inactiveCountryIds.length ? [{ country: { $in: inactiveCountryIds } }] : []),
        ],
    }).distinct('_id');
    const regionFilter = { active: true };
    if (inactiveCityIds.length) {
        regionFilter.$or = [
            { city: { $nin: inactiveCityIds } },
            { city: null },
            { city: { $exists: false } },
        ];
    }
    const regions = await Region.find(regionFilter)
        .populate({
            path: 'city',
            select: 'name nameAr image color country',
            populate: { path: 'country', select: 'name nameAr code image active' },
        })
        .sort({ order: 1, createdAt: -1 });

    const adPopulate = (query) => query
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .sort({ createdAt: -1 });

    const rawChalets = await adPopulate(Advertisement.find({ active: true, type: 'chalet' }));
    const rawAdvertisements = await adPopulate(Advertisement.find({ active: true }));
    const categoryFilter = {};
    applyActiveListFilter(categoryFilter, req);
    const { ensureDefaultSections } = require('../../sections/sectionService');
    await ensureDefaultSections();
    const rawCategories = await Category.find(categoryFilter)
        .populate('section', 'name nameAr image active order')
        .sort({ createdAt: -1 });

    const chalets = rawChalets.map(formatAdvertisement);
    const advertisements = rawAdvertisements.map(formatAdvertisement);
    await attachHasRooms(chalets.concat(advertisements));
    await attachDetailsHtml(chalets.concat(advertisements), req);

    SuccessResponse.ok(res, {
        data: {
            city: null,
            region: null,
            regions: regions.map(formatRegion),
            banners: rawBanners.map(formatBanner),
            chalets,
            advertisements,
            categories: formatCategories(rawCategories),
        },
    });
};

const formatAdvertisement = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    if (obj.image) obj.image = getImageUrl(obj.image);
    if (obj.category && obj.category.image) {
        obj.category.image = getImageUrl(obj.category.image);
    }
    if (obj.city && obj.city.image) {
        obj.city.image = getImageUrl(obj.city.image);
    }
    if (obj.region && typeof obj.region === 'object') {
        delete obj.region.image;
    }
    return obj;
};

exports.getAll = async (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            results: 0,
            data: { regions: [] },
            dbConnected: false,
        });
    }

    await ensureDefaultCountry();

    const filter = {};
    applyActiveListFilter(filter, req);
    const cityParam = req.query.city || req.query.cityId;
    const countryParam = req.query.country || req.query.countryId;
    if (cityParam && mongoose.Types.ObjectId.isValid(cityParam)) {
        filter.city = cityParam;
        if (shouldHideInactive(req)) {
            const city = await City.findById(cityParam).populate('country', 'active').select('active country');
            if (!city || isInactiveDoc(city) || isInactiveDoc(city.country)) {
                return SuccessResponse.ok(res, {
                    results: 0,
                    data: { regions: [] },
                });
            }
        }
    } else {
        if (countryParam) {
            if (!mongoose.Types.ObjectId.isValid(countryParam)) {
                return next(new APIError('errors.invalidCountryId', 400));
            }
            if (shouldHideInactive(req)) {
                const country = await Country.findById(countryParam).select('active');
                if (!country || isInactiveDoc(country)) {
                    return SuccessResponse.ok(res, {
                        results: 0,
                        data: { regions: [] },
                    });
                }
            }
            const countryCityIds = await City.find({ country: countryParam }).distinct('_id');
            filter.city = { $in: countryCityIds };
        } else if (shouldHideInactive(req)) {
            const inactiveCountryIds = await Country.find({ active: false }).distinct('_id');
            const inactiveCityIds = await City.find({
                $or: [
                    { active: false },
                    ...(inactiveCountryIds.length ? [{ country: { $in: inactiveCountryIds } }] : []),
                ],
            }).distinct('_id');
            if (inactiveCityIds.length) {
                filter.$or = [
                    { city: { $nin: inactiveCityIds } },
                    { city: null },
                    { city: { $exists: false } },
                ];
            }
        }
    }

    const rawRegions = await Region.find(filter)
        .populate({
            path: 'city',
            select: 'name nameAr image color country',
            populate: { path: 'country', select: 'name nameAr code image active' },
        })
        .sort({ order: 1, createdAt: -1 });
    const regions = rawRegions.map(formatRegion);

    SuccessResponse.ok(res, {
        results: regions.length,
        data: { regions },
    });
};

exports.getOne = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidRegionId', 400));
    }

    const region = await Region.findById(req.params.id).populate({
        path: 'city',
        select: 'name nameAr image color active country',
        populate: { path: 'country', select: 'name nameAr code image active' },
    });
    if (!region || (shouldHideInactive(req) && (isInactiveDoc(region) || isInactiveDoc(region.city) || isInactiveDoc(region.city?.country)))) {
        return next(new APIError('errors.regionNotFound', 404));
    }

    SuccessResponse.ok(res, {
        data: { region: formatRegion(region) },
    });
};

exports.getRegionData = async (req, res, next) => {
    const regionId = req.params.id || firstQueryId(req.query.regionId, req.query.region);
    const cityId = req.params.id ? '' : firstQueryId(req.query.cityId, req.query.city);

    if (!regionId) {
        if (cityId) {
            if (!req.query.cityId) req.query.cityId = cityId;
            const cityController = require('../../cities/controllers/cityController');
            return cityController.getCityData(req, res, next);
        }
        return exports.getAllScreenData(req, res);
    }

    if (!mongoose.Types.ObjectId.isValid(regionId)) {
        return next(new APIError('errors.invalidRegionId', 400));
    }

    let region = await Region.findById(regionId);
    if (region && shouldHideInactive(req) && isInactiveDoc(region)) {
        return next(new APIError('errors.regionNotFound', 404));
    }
    if (!region) {
        const cityDoc = await City.findById(regionId);
        if (cityDoc) {
            if (!req.params.id && !req.query.cityId) req.query.cityId = regionId;
            const cityController = require('../../cities/controllers/cityController');
            return cityController.getCityData(req, res, next);
        }
        return next(new APIError('errors.regionNotFound', 404));
    }

    const bannerConditions = [
        { $or: [{ region: regionId }, { region: null }, { region: { $exists: false } }] },
        ...bannerPositionConditions(req),
    ];

    const rawBanners = await queryBanners(req, { $and: bannerConditions });

    let adFilter = { region: regionId, active: true };
    if (region.points && region.points.length >= 3) {
        const bbox = getPolygonBoundingBox(region.points);
        if (bbox) {
            const geoCandidates = await Advertisement.find({
                active: true,
                latitude: { $gte: bbox.minLat, $lte: bbox.maxLat },
                longitude: { $gte: bbox.minLng, $lte: bbox.maxLng },
            }).select('_id latitude longitude');
            const matchedIds = geoCandidates
                .filter((a) => isPointInPolygon({ latitude: a.latitude, longitude: a.longitude }, region.points))
                .map((a) => a._id);
            if (matchedIds.length > 0) {
                adFilter = {
                    active: true,
                    $or: [{ region: regionId }, { _id: { $in: matchedIds } }],
                };
            }
        }
    }

    const rawChalets = await Advertisement.find({
        ...adFilter,
        type: 'chalet',
    }).populate('category', 'name nameAr image').populate('region', 'name nameAr').sort({ createdAt: -1 });

    const rawAdvertisements = await Advertisement.find(adFilter)
        .populate('category', 'name nameAr image')
        .populate('region', 'name nameAr')
        .sort({ createdAt: -1 });

    const categoryFilter = {};
    applyActiveListFilter(categoryFilter, req);
    const { ensureDefaultSections } = require('../../sections/sectionService');
    await ensureDefaultSections();
    const sectionFilter = {};
    applyPlaceFilter(sectionFilter, placeConditions({
        cityId: region.city ? String(region.city._id || region.city) : null,
        regionId,
    }));
    const visibleSectionIds = await Section.find(sectionFilter).distinct('_id');
    categoryFilter.$and = [...(categoryFilter.$and || []), {
        $or: [
            { section: { $in: visibleSectionIds } },
            { section: null },
            { section: { $exists: false } },
        ],
    }];
    const rawCategories = await Category.find(categoryFilter)
        .populate('section', 'name nameAr image active order city region')
        .sort({ createdAt: -1 });
    const chalets = rawChalets.map(formatAdvertisement);
    const advertisements = rawAdvertisements.map(formatAdvertisement);
    const listed = chalets.concat(advertisements);
    await attachHasRooms(listed);
    await attachDetailsHtml(listed, req);

    SuccessResponse.ok(res, {
        data: {
            region: formatRegion(region),
            banners: rawBanners.map(formatBanner),
            chalets,
            advertisements,
            categories: formatCategories(rawCategories),
        },
    });
};

exports.create = async (req, res, next) => {
    const nameAr = req.body.nameAr ? String(req.body.nameAr).trim() : '';
    const name = (req.body.name ? req.body.name.trim() : '') || nameAr;
    if (!name) {
        return next(new APIError('validation.nameRequired', 400));
    }

    const active = req.body.active !== undefined ? String(req.body.active) === 'true' : true;
    const order = req.body.order !== undefined ? Number(req.body.order) : 0;
    const points = parsePoints(req.body.points);
    const color = req.body.color ? req.body.color.trim() : '#2D4F2E';
    const cityParam = req.body.city || req.body.cityId;
    const city = cityParam && mongoose.Types.ObjectId.isValid(cityParam) ? cityParam : null;

    let image = '';
    if (req.file) {
        image = `regions/${req.file.filename}`;
    } else if (req.body.image) {
        image = getRelativeImagePath(req.body.image.trim());
    }

    const region = new Region({
        name,
        nameAr,
        city,
        image,
        active,
        order,
        points,
        color,
    });
    await region.save();

    if (points.length >= 3) {
        await syncAdvertisementsInZone(region);
    }

    const populated = await Region.findById(region._id).populate({
        path: 'city',
        select: 'name nameAr image color country',
        populate: { path: 'country', select: 'name nameAr code image active' },
    });

    SuccessResponse.created(res, {
        message: req.t ? req.t('messages.regionCreated') : 'Region created successfully.',
        data: { region: formatRegion(populated || region) },
    });
};

exports.update = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidRegionId', 400));
    }

    const region = await Region.findById(req.params.id);
    if (!region) {
        return next(new APIError('errors.regionNotFound', 404));
    }

    if (req.body.name !== undefined || req.body.nameAr !== undefined) {
        const trimmedName = req.body.name ? String(req.body.name).trim() : '';
        const trimmedAr = req.body.nameAr !== undefined ? String(req.body.nameAr || '').trim() : region.nameAr;
        const nextName = trimmedName || trimmedAr;
        if (!nextName) {
            return next(new APIError('validation.nameRequired', 400));
        }
        if (req.body.name !== undefined) region.name = nextName;
        if (req.body.nameAr !== undefined) region.nameAr = trimmedAr;
    }

    if (req.body.active !== undefined) {
        region.active = String(req.body.active) === 'true';
    }

    if (req.body.order !== undefined) {
        region.order = Number(req.body.order);
    }

    if (req.body.city !== undefined) {
        const cityParam = req.body.city || req.body.cityId;
        region.city = cityParam && mongoose.Types.ObjectId.isValid(cityParam) ? cityParam : null;
    }

    if (req.body.points !== undefined) {
        region.points = parsePoints(req.body.points);
        region.markModified('points');
    }

    if (req.body.color !== undefined) {
        region.color = req.body.color.trim();
    }

    if (req.file) {
        deleteImageFile(region.image);
        region.image = `regions/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
        const nextImage = getRelativeImagePath(String(req.body.image || '').trim());
        if (nextImage !== region.image) {
            deleteImageFile(region.image);
            region.image = nextImage;
        }
    }

    await region.save();

    if (region.points && region.points.length >= 3) {
        await syncAdvertisementsInZone(region);
    }

    const populated = await Region.findById(region._id).populate({
        path: 'city',
        select: 'name nameAr image color country',
        populate: { path: 'country', select: 'name nameAr code image active' },
    });

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.regionUpdated') : 'Region updated successfully.',
        data: { region: formatRegion(populated || region) },
    });
};

exports.remove = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidRegionId', 400));
    }

    const region = await Region.findById(req.params.id);
    if (!region) {
        return next(new APIError('errors.regionNotFound', 404));
    }

    if (region.image) {
        deleteImageFile(region.image);
    }
    await region.deleteOne();

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.regionDeleted') : 'Region deleted successfully.',
    });
};

exports.deleteImageFile = deleteImageFile;
exports.formatRegion = formatRegion;
