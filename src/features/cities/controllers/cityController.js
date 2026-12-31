const mongoose = require('mongoose');
const City = require('../models/cityModel');
const Country = require('../../countries/models/countryModel');
const Region = require('../../regions/models/regionModel');
const { ensureDefaultCountry, resolveCountryId } = require('../../countries/countryService');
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

const syncAdvertisementsInCityZone = async (cityDoc) => {
    if (!cityDoc || !Array.isArray(cityDoc.points) || cityDoc.points.length < 3) return 0;
    const bbox = getPolygonBoundingBox(cityDoc.points);
    if (!bbox) return 0;

    const candidateAds = await Advertisement.find({
        latitude: { $gte: bbox.minLat, $lte: bbox.maxLat },
        longitude: { $gte: bbox.minLng, $lte: bbox.maxLng },
    });

    const matchingAdIds = [];
    for (const ad of candidateAds) {
        if (isPointInPolygon({ latitude: ad.latitude, longitude: ad.longitude }, cityDoc.points)) {
            matchingAdIds.push(ad._id);
        }
    }

    if (matchingAdIds.length > 0) {
        await Advertisement.updateMany(
            { _id: { $in: matchingAdIds } },
            { $set: { city: cityDoc._id } }
        );
    }
    return matchingAdIds.length;
};

const formatCity = (doc, regionsCount = 0) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    if (obj.image) obj.image = getImageUrl(obj.image);
    obj.points = Array.isArray(obj.points) ? obj.points : [];
    obj.color = obj.color || '#2D4F2E';
    obj.regionsCount = regionsCount !== undefined ? regionsCount : (Array.isArray(obj.regions) ? obj.regions.length : 0);
    if (obj.country && typeof obj.country === 'object') {
        if (obj.country.image) obj.country.image = getImageUrl(obj.country.image);
        obj.country.id = obj.country.id || obj.country._id;
    }
    return obj;
};

const cityIsHidden = (req, city) => {
    if (!shouldHideInactive(req) || !city) return false;
    if (isInactiveDoc(city)) return true;
    return isInactiveDoc(city.country);
};

const applyCountryListFilter = async (filter, req) => {
    const countryParam = req.query.country || req.query.countryId;
    if (countryParam) {
        if (!mongoose.Types.ObjectId.isValid(countryParam)) {
            const err = new APIError('errors.invalidCountryId', 400);
            throw err;
        }
        filter.country = countryParam;
        if (shouldHideInactive(req)) {
            const country = await Country.findById(countryParam).select('active');
            if (!country || isInactiveDoc(country)) return false;
        }
        return true;
    }

    if (shouldHideInactive(req)) {
        const inactiveCountryIds = await Country.find({ active: false }).distinct('_id');
        if (inactiveCountryIds.length) {
            filter.$and = [...(filter.$and || []), {
                $or: [
                    { country: { $nin: inactiveCountryIds } },
                    { country: null },
                    { country: { $exists: false } },
                ],
            }];
        }
    }
    return true;
};

const formatRegion = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    obj.image = getImageUrl(obj.image);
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
            data: { cities: [] },
            dbConnected: false,
        });
    }

    await ensureDefaultCountry();

    const filter = {};
    applyActiveListFilter(filter, req);
    try {
        const visible = await applyCountryListFilter(filter, req);
        if (!visible) {
            return SuccessResponse.ok(res, {
                results: 0,
                data: { cities: [] },
            });
        }
    } catch (err) {
        return next(err);
    }

    const rawCities = await City.find(filter)
        .populate('country', 'name nameAr code image active')
        .sort({ order: 1, createdAt: -1 });

    const regionCounts = await Region.aggregate([
        { $group: { _id: '$city', count: { $sum: 1 } } },
    ]);
    const countsMap = {};
    regionCounts.forEach((r) => {
        if (r._id) countsMap[r._id.toString()] = r.count;
    });

    const cities = rawCities.map((c) => formatCity(c, countsMap[c._id.toString()] || 0));

    SuccessResponse.ok(res, {
        results: cities.length,
        data: { cities },
    });
};

exports.getOne = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCityId', 400));
    }

    await ensureDefaultCountry();

    const city = await City.findById(req.params.id).populate('country', 'name nameAr code image active');
    if (!city || cityIsHidden(req, city)) {
        return next(new APIError('errors.cityNotFound', 404));
    }

    const regionFilter = { city: city._id };
    applyActiveListFilter(regionFilter, req);
    const regions = await Region.find(regionFilter).sort({ order: 1, createdAt: -1 });

    SuccessResponse.ok(res, {
        data: {
            city: formatCity(city, regions.length),
            regions: regions.map(formatRegion),
        },
    });
};

exports.getCityRegions = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCityId', 400));
    }

    await ensureDefaultCountry();

    const city = await City.findById(req.params.id).populate('country', 'name nameAr code image active');
    if (!city || cityIsHidden(req, city)) {
        return next(new APIError('errors.cityNotFound', 404));
    }

    const filter = { city: city._id };
    applyActiveListFilter(filter, req);

    const regions = await Region.find(filter).sort({ order: 1, createdAt: -1 });

    SuccessResponse.ok(res, {
        results: regions.length,
        data: {
            city: formatCity(city, regions.length),
            regions: regions.map(formatRegion),
        },
    });
};

exports.getCityData = async (req, res, next) => {
    const cityId = req.params.id || firstQueryId(req.query.cityId, req.query.city, req.query.id);
    const regionId = req.params.id ? '' : firstQueryId(req.query.regionId, req.query.region);

    if (!cityId) {
        const regionController = require('../../regions/controllers/regionController');
        if (regionId) {
            return regionController.getRegionData(req, res, next);
        }
        return regionController.getAllScreenData(req, res);
    }

    if (!mongoose.Types.ObjectId.isValid(cityId)) {
        return next(new APIError('errors.invalidCityId', 400));
    }

    await ensureDefaultCountry();

    const city = await City.findById(cityId).populate('country', 'name nameAr code image active');
    if (!city || cityIsHidden(req, city)) {
        return next(new APIError('errors.cityNotFound', 404));
    }

    const regions = await Region.find({ city: cityId, active: true }).sort({ order: 1 });

    const bannerConditions = [
        { $or: [{ city: cityId }, { city: null }, { city: { $exists: false } }] },
    ];

    if (req.query.position) {
        const pos = req.query.position.toString().toLowerCase().trim();
        if (['top', 'center', 'bottom'].includes(pos)) {
            if (pos === 'top') {
                bannerConditions.push({
                    $or: [{ position: 'top' }, { position: null }, { position: { $exists: false } }],
                });
            } else {
                bannerConditions.push({ position: pos });
            }
        }
    }

    const rawBanners = await queryBanners(req, { $and: bannerConditions });

    let adFilter = {
        active: true,
        $or: [{ city: cityId }, { region: { $in: regions.map((r) => r._id) } }],
    };

    if (city.points && city.points.length >= 3) {
        const bbox = getPolygonBoundingBox(city.points);
        if (bbox) {
            const geoCandidates = await Advertisement.find({
                active: true,
                latitude: { $gte: bbox.minLat, $lte: bbox.maxLat },
                longitude: { $gte: bbox.minLng, $lte: bbox.maxLng },
            }).select('_id latitude longitude');
            const matchedIds = geoCandidates
                .filter((a) => isPointInPolygon({ latitude: a.latitude, longitude: a.longitude }, city.points))
                .map((a) => a._id);
            if (matchedIds.length > 0) {
                adFilter = {
                    active: true,
                    $or: [
                        { city: cityId },
                        { region: { $in: regions.map((r) => r._id) } },
                        { _id: { $in: matchedIds } },
                    ],
                };
            }
        }
    }

    const rawChalets = await Advertisement.find({
        ...adFilter,
        type: 'chalet',
    })
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .sort({ createdAt: -1 });

    const rawAdvertisements = await Advertisement.find(adFilter)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .sort({ createdAt: -1 });

    const categoryFilter = {};
    applyActiveListFilter(categoryFilter, req);
    const { ensureDefaultSections } = require('../../sections/sectionService');
    await ensureDefaultSections();
    const sectionFilter = {};
    applyPlaceFilter(sectionFilter, placeConditions({ cityId }));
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

    const formattedCity = formatCity(city, regions.length);

    SuccessResponse.ok(res, {
        data: {
            city: formattedCity,
            region: formattedCity,
            regions: regions.map(formatRegion),
            banners: rawBanners.map(formatBanner),
            chalets,
            advertisements,
            categories: rawCategories.map((c) => {
                const obj = c.toJSON();
                obj.image = getImageUrl(obj.image);
                if (obj.section && typeof obj.section === 'object' && obj.section.image) {
                    obj.section.image = getImageUrl(obj.section.image);
                }
                return obj;
            }),
        },
    });
};

exports.create = async (req, res, next) => {
    const nameAr = req.body.nameAr ? String(req.body.nameAr).trim() : '';
    const name = (req.body.name ? req.body.name.trim() : '') || nameAr;
    if (!name) {
        return next(new APIError('validation.nameRequired', 400));
    }

    let image = '';
    if (req.file) {
        image = `regions/${req.file.filename}`;
    } else if (req.body.image) {
        image = getRelativeImagePath(req.body.image.trim());
    }

    const active = req.body.active !== undefined ? String(req.body.active) === 'true' : true;
    const order = req.body.order !== undefined ? Number(req.body.order) : 0;
    const points = parsePoints(req.body.points);
    const color = req.body.color ? req.body.color.trim() : '#2D4F2E';

    let country;
    try {
        country = await resolveCountryId(req.body.country || req.body.countryId);
    } catch (err) {
        return next(err);
    }

    const city = new City({
        name,
        nameAr,
        country,
        image,
        active,
        order,
        points,
        color,
    });
    await city.save();
    await city.populate('country', 'name nameAr code image active');

    if (points.length >= 3) {
        await syncAdvertisementsInCityZone(city);
    }

    SuccessResponse.created(res, {
        message: req.t ? req.t('messages.cityCreated') : 'City created successfully.',
        data: { city: formatCity(city, 0) },
    });
};

exports.update = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCityId', 400));
    }

    const city = await City.findById(req.params.id);
    if (!city) {
        return next(new APIError('errors.cityNotFound', 404));
    }

    if (req.body.name !== undefined || req.body.nameAr !== undefined) {
        const trimmedName = req.body.name ? String(req.body.name).trim() : '';
        const trimmedAr = req.body.nameAr !== undefined ? String(req.body.nameAr || '').trim() : city.nameAr;
        const nextName = trimmedName || trimmedAr;
        if (!nextName) {
            return next(new APIError('validation.nameRequired', 400));
        }
        if (req.body.name !== undefined) city.name = nextName;
        if (req.body.nameAr !== undefined) city.nameAr = trimmedAr;
    }
    if (req.body.active !== undefined) {
        city.active = String(req.body.active) === 'true';
    }

    if (req.body.order !== undefined) {
        city.order = Number(req.body.order);
    }

    if (req.body.color !== undefined) {
        city.color = req.body.color.trim() || '#2D4F2E';
    }

    if (req.body.country !== undefined || req.body.countryId !== undefined) {
        try {
            city.country = await resolveCountryId(req.body.country || req.body.countryId);
        } catch (err) {
            return next(err);
        }
    }

    if (req.body.points !== undefined) {
        city.points = parsePoints(req.body.points);
    }

    if (req.file) {
        deleteImageFile(city.image);
        city.image = `regions/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
        const trimmedImage = req.body.image.trim();
        if (trimmedImage !== city.image) {
            deleteImageFile(city.image);
            city.image = getRelativeImagePath(trimmedImage);
        }
    }

    await city.save();
    await city.populate('country', 'name nameAr code image active');

    if (city.points && city.points.length >= 3) {
        await syncAdvertisementsInCityZone(city);
    }

    const regionsCount = await Region.countDocuments({ city: city._id });

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.cityUpdated') : 'City updated successfully.',
        data: { city: formatCity(city, regionsCount) },
    });
};

exports.remove = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCityId', 400));
    }

    const city = await City.findById(req.params.id);
    if (!city) {
        return next(new APIError('errors.cityNotFound', 404));
    }

    deleteImageFile(city.image);
    await city.deleteOne();

    await Advertisement.updateMany({ city: city._id }, { $set: { city: null } });
    await Banner.updateMany({ city: city._id }, { $set: { city: null } });
    await Region.updateMany({ city: city._id }, { $set: { city: null } });

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.cityDeleted') : 'City deleted successfully.',
    });
};
