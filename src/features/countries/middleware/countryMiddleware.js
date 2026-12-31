const mongoose = require('mongoose');
const APIError = require('../../../utils/apiError');

const validateCountryId = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCountryId', 400));
    }
    next();
};

const validateCreateCountry = (req, _res, next) => {
    const name = req.body.name ? String(req.body.name).trim() : '';
    const nameAr = req.body.nameAr ? String(req.body.nameAr).trim() : '';
    if (!name && !nameAr) {
        return next(new APIError('validation.nameRequired', 400));
    }
    if (name) req.body.name = name;
    next();
};

const validateUpdateCountry = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCountryId', 400));
    }

    if (req.body.name !== undefined) {
        const trimmedName = String(req.body.name).trim();
        if (!trimmedName && req.body.nameAr === undefined) {
            return next(new APIError('validation.nameRequired', 400));
        }
        req.body.name = trimmedName;
    }

    next();
};

module.exports = {
    validateCountryId,
    validateCreateCountry,
    validateUpdateCountry,
};
