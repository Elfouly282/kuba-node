const mongoose = require('mongoose');
const Banner = require('../models/bannerModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Region = require('../../regions/models/regionModel');
const City = require('../../cities/models/cityModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl, getRelativeImagePath, deleteImageFile } = require('../../../utils/imageUrl');
const { isPublicListing } = require('../../search/listingSearch');
const {
    applyActiveListFilter,
    shouldHideInactive,
    isInactiveDoc,
    parseActiveBody,
} = require('../../../utils/activeFilter');
const {
    formatBannerLink,
    resolveStoredLinkType,
    resolveBannerLinkInput,
    hasLinkFields,
} = require('../bannerLink');

const isPublicBannerTarget = (banner) => {
    const linkType = resolveStoredLinkType(banner);
    if (linkType !== 'advertisement') return true;
    return isPublicListing(banner.advertisementId);
};

const formatBanner = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
    const link = formatBannerLink(obj);
    return {
        id: (obj._id || obj.id).toString(),
        image: getImageUrl(obj.image),
        position: obj.position || 'top',
        active: obj.active !== false,
        linkType: link.linkType,
        advertisementId: link.advertisementId,
        targetPage: link.targetPage,
        clickable: link.clickable,
        city: obj.city
            ? (typeof obj.city === 'object' && obj.city._id
                ? {
                    id: obj.city._id.toString(),
                    name: obj.city.name,
                    nameAr: obj.city.nameAr || '',
                    image: obj.city.image ? getImageUrl(obj.city.image) : '',
                }
                : obj.city.toString())
            : null,
        region: obj.region
            ? (typeof obj.region === 'object' && obj.region._id
                ? {
                    id: obj.region._id.toString(),
                    name: obj.region.name,
                    nameAr: obj.region.nameAr || '',
                }
                : obj.region.toString())
            : null,
    };
};

const queryBanners = async (req, filter = {}, options = {}) => {
    const queryFilter = filter.$and ? { $and: [...filter.$and] } : { ...filter };
    applyActiveListFilter(queryFilter, req);

    let query = Banner.find(queryFilter).sort({ createdAt: -1 });
    if (options.populatePlaces) {
        query = query
            .populate('city', 'name nameAr image')
            .populate('region', 'name nameAr');
    }
    if (shouldHideInactive(req)) {
        query = query.populate('advertisementId', 'active status');
    }

    let banners = await query;
    if (shouldHideInactive(req)) {
        banners = banners.filter((banner) => !isInactiveDoc(banner) && isPublicBannerTarget(banner));
    }
    return banners;
};

exports.getAll = async (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            results: 0,
            data: { banners: [] },
            dbConnected: false,
        });
    }

    const andConditions = [];

    const cityParam = req.query.city || req.query.cityId;
    if (cityParam && mongoose.Types.ObjectId.isValid(cityParam)) {
        if (req.query.strict === 'true') {
            andConditions.push({ city: cityParam });
        } else {
            andConditions.push({
                $or: [
                    { city: cityParam },
                    { city: null },
                    { city: { $exists: false } },
                ],
            });
        }
    }

    const regionParam = req.query.region || req.query.regionId;
    if (regionParam && mongoose.Types.ObjectId.isValid(regionParam)) {
        if (req.query.strict === 'true') {
            andConditions.push({ region: regionParam });
        } else {
            andConditions.push({
                $or: [
                    { region: regionParam },
                    { region: null },
                    { region: { $exists: false } },
                ],
            });
        }
    }

    if (req.query.position) {
        const pos = req.query.position.toString().toLowerCase().trim();
        if (!['top', 'center', 'bottom'].includes(pos)) {
            return next(new APIError('errors.invalidPosition', 400));
        }
        if (pos === 'top') {
            andConditions.push({
                $or: [
                    { position: 'top' },
                    { position: null },
                    { position: { $exists: false } },
                ],
            });
        } else {
            andConditions.push({ position: pos });
        }
    }

    const filter = andConditions.length > 0 ? { $and: andConditions } : {};
    const rawBanners = await queryBanners(req, filter, { populatePlaces: true });
    const banners = rawBanners.map(formatBanner);

    SuccessResponse.ok(res, {
        results: banners.length,
        data: { banners },
    });
};

exports.getOne = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidBannerId', 400));
    }

    const banner = await Banner.findById(req.params.id)
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('advertisementId', 'active status');
    if (!banner) {
        return next(new APIError('errors.bannerNotFound', 404));
    }
    if (shouldHideInactive(req) && (isInactiveDoc(banner) || !isPublicBannerTarget(banner))) {
        return next(new APIError('errors.bannerNotFound', 404));
    }

    SuccessResponse.ok(res, {
        data: { banner: formatBanner(banner) },
    });
};


const applyResolvedLink = async (resolved, next) => {
    if (resolved.errorKey) {
        next(new APIError(resolved.errorKey, resolved.status || 400));
        return null;
    }

    const { linkType, advertisementId, targetPage } = resolved.fields;
    if (linkType === 'advertisement') {
        if (!mongoose.Types.ObjectId.isValid(advertisementId)) {
            next(new APIError('errors.invalidAdvertisementId', 400));
            return null;
        }
        const adExists = await Advertisement.findById(advertisementId);
        if (!adExists) {
            next(new APIError('errors.advertisementNotFound', 404));
            return null;
        }
    }

    return { linkType, advertisementId, targetPage };
};

exports.create = async (req, res, next) => {
    const resolvedLink = await applyResolvedLink(resolveBannerLinkInput(req.body), next);
    if (!resolvedLink) return;
    const { linkType, advertisementId, targetPage } = resolvedLink;

    let city = null;
    if (req.body.city && req.body.city.toString().trim() !== '') {
        const cId = req.body.city.toString().trim();
        if (!mongoose.Types.ObjectId.isValid(cId)) {
            return next(new APIError('errors.invalidCityId', 400));
        }
        const cityExists = await City.findById(cId);
        if (!cityExists) {
            return next(new APIError('errors.cityNotFound', 404));
        }
        city = cId;
    }

    let region = null;
    if (req.body.region && req.body.region.toString().trim() !== '') {
        const regId = req.body.region.toString().trim();
        if (!mongoose.Types.ObjectId.isValid(regId)) {
            return next(new APIError('errors.invalidRegionId', 400));
        }
        const regExists = await Region.findById(regId);
        if (!regExists) {
            return next(new APIError('errors.regionNotFound', 404));
        }
        region = regId;
        if (!city && regExists.city) {
            city = regExists.city;
        }
    }

    let position = 'top';
    if (req.body.position !== undefined && req.body.position !== null && req.body.position.toString().trim() !== '') {
        const pos = req.body.position.toString().toLowerCase().trim();
        if (!['top', 'center', 'bottom'].includes(pos)) {
            return next(new APIError('errors.invalidPosition', 400));
        }
        position = pos;
    }

    let image = null;
    if (req.file) {
        image = `banners/${req.file.filename}`;
    } else if (req.body.image) {
        image = getRelativeImagePath(req.body.image.trim());
    }

    if (!image) {
        return next(new APIError('errors.imageRequired', 400));
    }

    const banner = await Banner.create({
        image,
        linkType,
        advertisementId,
        targetPage,
        position,
        city,
        region,
        active: parseActiveBody(req.body.active, true),
    });

    const populated = await Banner.findById(banner._id)
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr');

    SuccessResponse.created(res, {
        message: req.t ? req.t('messages.bannerCreated') : 'Banner created successfully.',
        data: { banner: formatBanner(populated) },
    });
};

exports.update = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidBannerId', 400));
    }

    const banner = await Banner.findById(req.params.id);
    if (!banner) {
        return next(new APIError('errors.bannerNotFound', 404));
    }

    if (hasLinkFields(req.body)) {
        const resolvedLink = await applyResolvedLink(resolveBannerLinkInput(req.body, banner), next);
        if (!resolvedLink) return;
        banner.linkType = resolvedLink.linkType;
        banner.advertisementId = resolvedLink.advertisementId;
        banner.targetPage = resolvedLink.targetPage;
    }

    if (req.body.city !== undefined) {
        const newCity = req.body.city ? req.body.city.toString().trim() : '';
        if (newCity && newCity !== 'null' && newCity !== '') {
            if (!mongoose.Types.ObjectId.isValid(newCity)) {
                return next(new APIError('errors.invalidCityId', 400));
            }
            const cityExists = await City.findById(newCity);
            if (!cityExists) {
                return next(new APIError('errors.cityNotFound', 404));
            }
            banner.city = newCity;
        } else {
            banner.city = null;
        }
    }

    if (req.body.region !== undefined) {
        const newRegion = req.body.region ? req.body.region.toString().trim() : '';
        if (newRegion && newRegion !== 'null' && newRegion !== '') {
            if (!mongoose.Types.ObjectId.isValid(newRegion)) {
                return next(new APIError('errors.invalidRegionId', 400));
            }
            const regExists = await Region.findById(newRegion);
            if (!regExists) {
                return next(new APIError('errors.regionNotFound', 404));
            }
            banner.region = newRegion;
            if (!banner.city && regExists.city) {
                banner.city = regExists.city;
            }
        } else {
            banner.region = null;
        }
    }

    if (req.body.position !== undefined) {
        const pos = req.body.position ? req.body.position.toString().toLowerCase().trim() : '';
        if (!['top', 'center', 'bottom'].includes(pos)) {
            return next(new APIError('errors.invalidPosition', 400));
        }
        banner.position = pos;
    }

    if (req.body.active !== undefined) {
        banner.active = parseActiveBody(req.body.active, banner.active !== false);
    }

    if (req.file) {
        deleteImageFile(banner.image);
        banner.image = `banners/${req.file.filename}`;
    } else if (req.body.image !== undefined && req.body.image.trim() !== '') {
        const newRelative = getRelativeImagePath(req.body.image.trim());
        if (banner.image !== newRelative) {
            deleteImageFile(banner.image);
            banner.image = newRelative;
        }
    }

    await banner.save();

    const populated = await Banner.findById(banner._id)
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr');

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.bannerUpdated') : 'Banner updated successfully.',
        data: { banner: formatBanner(populated) },
    });
};

exports.remove = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidBannerId', 400));
    }

    const banner = await Banner.findById(req.params.id);
    if (!banner) {
        return next(new APIError('errors.bannerNotFound', 404));
    }

    deleteImageFile(banner.image);
    await banner.deleteOne();

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.bannerDeleted') : 'Banner deleted successfully.',
    });
};

exports.deleteImageFile = deleteImageFile;
exports.formatBanner = formatBanner;
exports.queryBanners = queryBanners;
