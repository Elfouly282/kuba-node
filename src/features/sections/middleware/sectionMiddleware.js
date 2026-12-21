const mongoose = require('mongoose');
const APIError = require('../../../utils/apiError');

const validateSectionId = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidSectionId', 400));
    }
    next();
};

const validateCreateSection = (req, _res, next) => {
    const name = req.body.name ? String(req.body.name).trim() : '';
    const nameAr = req.body.nameAr ? String(req.body.nameAr).trim() : '';
    if (!name && !nameAr) {
        return next(new APIError('validation.nameRequired', 400));
    }
    if (name) req.body.name = name;
    next();
};

const validateUpdateSection = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidSectionId', 400));
    }

    if (req.body.name !== undefined) {
        const trimmedName = String(req.body.name).trim();
        if (!trimmedName) {
            return next(new APIError('validation.nameRequired', 400));
        }
        req.body.name = trimmedName;
    }

    next();
};

module.exports = {
    validateSectionId,
    validateCreateSection,
    validateUpdateSection,
};
