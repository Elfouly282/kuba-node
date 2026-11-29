const mongoose = require('mongoose');
const User = require('../../auth/models/userModel');
const Category = require('../../categories/models/categoryModel');
const UnitType = require('../../unit-types/models/unitTypeModel');
const OwnerRegistrationRequest = require('../models/ownerRegistrationRequestModel');
const APIError = require('../../../utils/apiError');
const { buildPricingData } = require('../../advertisements/middleware/advertisementMiddleware');

const KUBA_OWNER_EMAIL = /@kuba-app\.com$/i;

const validateOwnerListingApplication = async (req, res, next) => {
    let { title, category, unitType, type, ownerName, ownerEmail, ownerPassword } = req.body;

    if ((!title || !String(title).trim()) && req.body.titleAr) {
        title = String(req.body.titleAr).trim();
    }
    if (!title || !String(title).trim()) {
        return next(new APIError('validation.titleRequired', 400));
    }

    ownerName = ownerName ? String(ownerName).trim() : '';
    ownerEmail = ownerEmail ? String(ownerEmail).toLowerCase().trim() : '';
    ownerPassword = ownerPassword ? String(ownerPassword) : '';

    if (!ownerName || !ownerEmail || !ownerPassword) {
        return next(new APIError('errors.ownerDashboardAccountRequired', 400));
    }

    if (!KUBA_OWNER_EMAIL.test(ownerEmail)) {
        return next(new APIError('errors.ownerDashboardEmailInvalid', 400));
    }

    if (ownerPassword.length < 8) {
        return next(new APIError('validation.passwordTooShort', 400));
    }

    if (!category || !mongoose.Types.ObjectId.isValid(category)) {
        return next(new APIError('errors.invalidCategoryId', 400));
    }
    const catExists = await Category.findById(category);
    if (!catExists) {
        return next(new APIError('errors.categoryNotFound', 400));
    }

    let validUnitType = null;
    let resolvedType = type || 'apartment';
    if (unitType && mongoose.Types.ObjectId.isValid(unitType)) {
        const utDoc = await UnitType.findById(unitType);
        if (!utDoc) {
            return next(new APIError('errors.unitTypeNotFound', 400));
        }
        validUnitType = utDoc._id;
        resolvedType = utDoc.slug || resolvedType;
    } else if (type && typeof type === 'string') {
        const utDoc = await UnitType.findOne({ slug: type.toLowerCase() });
        if (utDoc) {
            validUnitType = utDoc._id;
            resolvedType = utDoc.slug || resolvedType;
        }
    }

    const existingUser = await User.findOne({ email: ownerEmail }).setOptions({ includeInactive: true });
    if (existingUser) {
        return next(new APIError('errors.ownerDashboardEmailTaken', 400));
    }

    req.validatedOwnerApplication = {
        ownerName,
        ownerEmail,
        ownerPassword,
        ownerPhone: req.body.ownerPhone ? String(req.body.ownerPhone).trim() : null,
    };

    req.validatedAdData = {
        validCategory: catExists._id,
        validUnitType,
        resolvedType,
        sanitizedAttributes: {},
        pricing: buildPricingData(req.body),
    };

    next();
};

const ensureNoPendingOwnerRequest = async (req, _res, next) => {
    const email = req.validatedOwnerApplication?.ownerEmail
        || (req.body.ownerEmail ? String(req.body.ownerEmail).toLowerCase().trim() : '');

    if (!email) {
        return next(new APIError('errors.ownerDashboardAccountRequired', 400));
    }

    const pending = await OwnerRegistrationRequest.findOne({
        ownerEmail: email,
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
    validateOwnerListingApplication,
    ensureNoPendingOwnerRequest,
    validateOwnerRequestId,
};