const mongoose = require('mongoose');
const OwnerRegistrationRequest = require('../models/ownerRegistrationRequestModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const User = require('../../auth/models/userModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { createPendingAdvertisement } = require('../services/createPendingAdvertisement');
const { presentOne } = require('../../advertisements/controllers/advertisementController');
const {
    sendOwnerRequestApprovedEmail,
    sendOwnerRequestRejectedEmail,
} = require('../../../utils/sendEmail');

const POPULATE_AD = [
    { path: 'category', select: 'name nameAr image' },
    { path: 'city', select: 'name nameAr image' },
    { path: 'region', select: 'name nameAr' },
    { path: 'unitType', select: 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit' },
];

const formatRequest = async (doc, req) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };

    obj.dashboardAccount = {
        name: obj.ownerName,
        email: obj.ownerEmail,
        phone: obj.ownerPhone || null,
    };
    delete obj.ownerName;
    delete obj.ownerEmail;
    delete obj.ownerPhone;

    if (obj.ownerUser && typeof obj.ownerUser === 'object' && (obj.ownerUser._id || obj.ownerUser.id)) {
        obj.dashboardAccount.userId = obj.ownerUser._id || obj.ownerUser.id;
    }

    if (obj.advertisement && typeof obj.advertisement === 'object' && obj.advertisement._id) {
        obj.advertisement = await presentOne(obj.advertisement, req);
    }

    if (obj.reviewedBy && typeof obj.reviewedBy === 'object') {
        obj.reviewedBy = {
            id: obj.reviewedBy._id,
            name: obj.reviewedBy.name,
            email: obj.reviewedBy.email,
        };
    }

    return obj;
};

exports.submit = async (req, res, next) => {
    const app = req.validatedOwnerApplication;
    if (!app) {
        return next(new APIError('errors.ownerDashboardAccountRequired', 400));
    }

    let advertisement;
    try {
        advertisement = await createPendingAdvertisement(req);
    } catch (err) {
        return next(err);
    }

    const ownerRequest = await OwnerRegistrationRequest.create({
        ownerName: app.ownerName,
        ownerEmail: app.ownerEmail,
        ownerPhone: app.ownerPhone,
        ownerPasswordPending: app.ownerPassword,
        advertisement: advertisement._id,
        status: 'pending',
    });

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'advertisement', populate: POPULATE_AD });

    SuccessResponse.created(res, {
        message: req.t('messages.ownerRequestSubmitted'),
        data: {
            request: await formatRequest(populated, req),
        },
    });
};

exports.getAll = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);
        const skip = (page - 1) * limit;

        const filter = {};
        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.search) {
            const regex = new RegExp(req.query.search.trim(), 'i');
            const ads = await Advertisement.find({ title: regex }).select('_id');
            filter.$or = [
                { ownerName: regex },
                { ownerEmail: regex },
                { ownerPhone: regex },
                { advertisement: { $in: ads.map((a) => a._id) } },
            ];
        }

        const total = await OwnerRegistrationRequest.countDocuments(filter);
        const requests = await OwnerRegistrationRequest.find(filter)
            .populate({ path: 'ownerUser', select: 'name email phone role active' })
            .populate({ path: 'advertisement', populate: POPULATE_AD })
            .populate({ path: 'reviewedBy', select: 'name email' })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const formatted = await Promise.all(requests.map((r) => formatRequest(r, req)));

        SuccessResponse.ok(res, {
            results: formatted.length,
            total,
            page,
            totalPages: Math.ceil(total / limit) || 1,
            data: { requests: formatted },
        });
    } catch (err) {
        next(err);
    }
};

exports.getOne = async (req, res, next) => {
    const ownerRequest = await OwnerRegistrationRequest.findById(req.params.id)
        .populate({ path: 'ownerUser', select: 'name email phone role active' })
        .populate({ path: 'advertisement', populate: POPULATE_AD })
        .populate({ path: 'reviewedBy', select: 'name email' });

    if (!ownerRequest) {
        return next(new APIError('errors.ownerRequestNotFound', 404));
    }

    SuccessResponse.ok(res, {
        data: { request: await formatRequest(ownerRequest, req) },
    });
};

exports.approve = async (req, res, next) => {
    const ownerRequest = await OwnerRegistrationRequest.findById(req.params.id)
        .select('+ownerPasswordPending');

    if (!ownerRequest) {
        return next(new APIError('errors.ownerRequestNotFound', 404));
    }
    if (ownerRequest.status !== 'pending') {
        return next(new APIError('errors.ownerRequestNotPending', 400));
    }

    if (!ownerRequest.ownerPasswordPending) {
        return next(new APIError('errors.ownerDashboardPasswordMissing', 400));
    }

    const advertisement = await Advertisement.findById(ownerRequest.advertisement);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    let ownerUser = await User.findOne({ email: ownerRequest.ownerEmail }).setOptions({ includeInactive: true });
    if (ownerUser) {
        return next(new APIError('errors.ownerDashboardEmailTaken', 400));
    }

    ownerUser = await User.create({
        name: ownerRequest.ownerName,
        email: ownerRequest.ownerEmail,
        password: ownerRequest.ownerPasswordPending,
        phone: ownerRequest.ownerPhone,
        role: 'owner',
        provider: 'local',
        active: true,
        isEmailVerified: true,
    });

    advertisement.status = 'published';
    advertisement.active = true;
    advertisement.owner = ownerUser._id;
    await advertisement.save();

    ownerRequest.status = 'approved';
    ownerRequest.ownerUser = ownerUser._id;
    ownerRequest.ownerPasswordPending = undefined;
    ownerRequest.reviewedBy = req.user._id;
    ownerRequest.reviewedAt = new Date();
    if (req.body.notes) ownerRequest.notes = String(req.body.notes).trim();
    await ownerRequest.save();

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'ownerUser', select: 'name email phone role active' })
        .populate({ path: 'advertisement', populate: POPULATE_AD })
        .populate({ path: 'reviewedBy', select: 'name email' });

    const locale = req.locale === 'ar' || req.headers['accept-language']?.startsWith('ar') ? 'ar' : 'en';
    sendOwnerRequestApprovedEmail(
        ownerUser.email,
        ownerUser.name,
        advertisement.title || advertisement.titleAr,
        locale,
    ).catch(console.error);

    SuccessResponse.ok(res, {
        message: req.t('messages.ownerRequestApproved'),
        data: { request: await formatRequest(populated, req) },
    });
};

exports.reject = async (req, res, next) => {
    const ownerRequest = await OwnerRegistrationRequest.findById(req.params.id)
        .select('+ownerPasswordPending');

    if (!ownerRequest) {
        return next(new APIError('errors.ownerRequestNotFound', 404));
    }
    if (ownerRequest.status !== 'pending') {
        return next(new APIError('errors.ownerRequestNotPending', 400));
    }

    const advertisement = await Advertisement.findById(ownerRequest.advertisement);
    const reason = req.body.rejectionReason ? String(req.body.rejectionReason).trim() : '';

    ownerRequest.status = 'rejected';
    ownerRequest.rejectionReason = reason;
    ownerRequest.ownerPasswordPending = undefined;
    ownerRequest.reviewedBy = req.user._id;
    ownerRequest.reviewedAt = new Date();
    if (req.body.notes) ownerRequest.notes = String(req.body.notes).trim();
    await ownerRequest.save();

    if (advertisement) {
        advertisement.status = 'archived';
        advertisement.active = false;
        await advertisement.save();
    }

    const locale = req.locale === 'ar' || req.headers['accept-language']?.startsWith('ar') ? 'ar' : 'en';
    sendOwnerRequestRejectedEmail(
        ownerRequest.ownerEmail,
        ownerRequest.ownerName,
        reason,
        locale,
    ).catch(console.error);

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'advertisement', populate: POPULATE_AD })
        .populate({ path: 'reviewedBy', select: 'name email' });

    SuccessResponse.ok(res, {
        message: req.t('messages.ownerRequestRejected'),
        data: { request: await formatRequest(populated, req) },
    });
};