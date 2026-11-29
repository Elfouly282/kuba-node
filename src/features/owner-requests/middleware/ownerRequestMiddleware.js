const mongoose = require('mongoose');
const OwnerRegistrationRequest = require('../models/ownerRegistrationRequestModel');
const APIError = require('../../../utils/apiError');

const ensureNoPendingOwnerRequest = async (req, _res, next) => {
    const pending = await OwnerRegistrationRequest.findOne({
        user: req.user._id,
        status: 'pending',
    });
    if (pending) {
        return next(new APIError('errors.ownerRequestAlreadyPending', 409));
    }
    next();
};

const validateOwnerRequestId = (req, _res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidOwnerRequestId', 400));
    }
    next();
};

module.exports = {
    ensureNoPendingOwnerRequest,
    validateOwnerRequestId,
};