const mongoose = require('mongoose');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Region = require('../../regions/models/regionModel');
const Banner = require('../models/bannerModel');
const APIError = require('../../../utils/apiError');
const {
    hasLinkFields,
    resolveBannerLinkInput,
} = require('../bannerLink');

const ALLOWED_POSITIONS = ['top', 'center', 'bottom'];

const validateBannerId = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidBannerId', 400));
    }
    next();
};

const validateBannerLink = async (req, next, { required, current = null }) => {
    if (!required && !hasLinkFields(req.body)) return true;

    const resolved = resolveBannerLinkInput(req.body, current);
    if (resolved.errorKey) {
        next(new APIError(resolved.errorKey, resolved.status || 400));
        return false;
    }

    if (resolved.fields.linkType === 'advertisement') {
        const advertisementId = resolved.fields.advertisementId;
        if (!mongoose.Types.ObjectId.isValid(advertisementId)) {
            next(new APIError('errors.invalidAdvertisementId', 400));
            return false;
        }
        const adExists = await Advertisement.findById(advertisementId);
        if (!adExists) {
            next(new APIError('errors.advertisementNotFound', 404));
            return false;
        }
    }

    return true;
};

const validateCreateBanner = async (req, _res, next) => {
    const linkOk = await validateBannerLink(req, next, { required: true });
    if (!linkOk) return;

    if (req.body.region && req.body.region.toString().trim() !== '') {
        const regId = req.body.region.toString().trim();
        if (!mongoose.Types.ObjectId.isValid(regId)) {
            return next(new APIError('errors.invalidRegionId', 400));
        }
        const regExists = await Region.findById(regId);
        if (!regExists) {
            return next(new APIError('errors.regionNotFound', 404));
        }
    }

    if (req.body.position !== undefined && req.body.position !== null && req.body.position.toString().trim() !== '') {
        const pos = req.body.position.toString().toLowerCase().trim();
        if (!ALLOWED_POSITIONS.includes(pos)) {
            return next(new APIError('errors.invalidPosition', 400));
        }
    }

    const hasImage = Boolean(req.file || (req.body.image && req.body.image.trim() !== ''));
    if (!hasImage) {
        return next(new APIError('errors.imageRequired', 400));
    }

    next();
};

const validateUpdateBanner = async (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidBannerId', 400));
    }

    let currentBanner = null;
    if (hasLinkFields(req.body)) {
        currentBanner = await Banner.findById(req.params.id);
        if (!currentBanner) {
            return next(new APIError('errors.bannerNotFound', 404));
        }
    }

    const linkOk = await validateBannerLink(req, next, { required: false, current: currentBanner });
    if (!linkOk) return;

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
        }
    }

    if (req.body.position !== undefined) {
        const pos = req.body.position ? req.body.position.toString().toLowerCase().trim() : '';
        if (!ALLOWED_POSITIONS.includes(pos)) {
            return next(new APIError('errors.invalidPosition', 400));
        }
    }

    next();
};

module.exports = {
    validateBannerId,
    validateCreateBanner,
    validateUpdateBanner,
};
