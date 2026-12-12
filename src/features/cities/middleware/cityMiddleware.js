const mongoose = require('mongoose');
const APIError = require('../../../utils/apiError');
const { firstQueryId } = require('../../../utils/queryId');

const validateCityId = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCityId', 400));
    }
    next();
};

const validateCityDataRequest = (req, _res, next) => {
    const cityId = req.params.id || firstQueryId(req.query.cityId, req.query.city, req.query.id);
    if (req.params.id && !mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCityId', 400));
    }
    if (cityId && !mongoose.Types.ObjectId.isValid(cityId)) {
        return next(new APIError('errors.invalidCityId', 400));
    }

    const regionId = req.params.id ? '' : firstQueryId(req.query.regionId, req.query.region);
    if (regionId && !mongoose.Types.ObjectId.isValid(regionId)) {
        return next(new APIError('errors.invalidRegionId', 400));
    }

    if (cityId) req.cityId = cityId;
    next();
};

const validateCreateCity = (req, _res, next) => {
    const name = req.body.name ? req.body.name.trim() : '';
    if (!name) {
        return next(new APIError('validation.nameRequired', 400));
    }
    req.body.name = name;
    next();
};

const validateUpdateCity = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCityId', 400));
    }

    if (req.body.name !== undefined) {
        const trimmedName = req.body.name.trim();
        if (!trimmedName) {
            return next(new APIError('validation.nameRequired', 400));
        }
        req.body.name = trimmedName;
    }

    next();
};

module.exports = {
    validateCityId,
    validateCityDataRequest,
    validateCreateCity,
    validateUpdateCity,
};
