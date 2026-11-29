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

    if (obj.user && typeof obj.user === 'object' && obj.user._id) {
        obj.user = {
            id: obj.user._id,
            name: obj.user.name,
            email: obj.user.email,
            phone: obj.user.phone,
            role: obj.user.role,
            active: obj.user.active,
            isEmailVerified: obj.user.isEmailVerified,
        };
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
    let advertisement;
    try {
        advertisement = await createPendingAdvertisement(req);
    } catch (err) {
        return next(err);
    }

    const ownerRequest = await OwnerRegistrationRequest.create({
        user: req.user._id,
        advertisement: advertisement._id,
        status: 'pending',
    });

    if (!advertisement.owner) {
        advertisement.owner = req.user._id;
        await advertisement.save();
    }

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'user', select: 'name email phone role active isEmailVerified' })
        .populate({ path: 'advertisement', populate: POPULATE_AD });

    SuccessResponse.created(res, {
        message: req.t('messages.ownerRequestSubmitted'),
        data: {
            request: await formatRequest(populated, req),
        },
    });
};

exports.getMyRequest = async (req, res, next) => {
    const latest = await OwnerRegistrationRequest.findOne({ user: req.user._id })
        .sort({ createdAt: -1 })
        .populate({ path: 'user', select: 'name email phone role' })
        .populate({ path: 'advertisement', populate: POPULATE_AD });

    if (!latest) {
        return next(new APIError('errors.ownerRequestNotFound', 404));
    }

    SuccessResponse.ok(res, {
        data: { request: await formatRequest(latest, req) },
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
            const users = await User.find({
                $or: [{ email: regex }, { name: regex }, { phone: regex }],
            })
                .setOptions({ includeInactive: true })
                .select('_id');
            const ads = await Advertisement.find({ title: regex }).select('_id');
            filter.$or = [
                { user: { $in: users.map((u) => u._id) } },
                { advertisement: { $in: ads.map((a) => a._id) } },
            ];
        }

        const total = await OwnerRegistrationRequest.countDocuments(filter);
        const requests = await OwnerRegistrationRequest.find(filter)
            .populate({ path: 'user', select: 'name email phone role active isEmailVerified', options: { includeInactive: true } })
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
        .populate({ path: 'user', select: 'name email phone role active isEmailVerified', options: { includeInactive: true } })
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
    const ownerRequest = await OwnerRegistrationRequest.findById(req.params.id);
    if (!ownerRequest) {
        return next(new APIError('errors.ownerRequestNotFound', 404));
    }
    if (ownerRequest.status !== 'pending') {
        return next(new APIError('errors.ownerRequestNotPending', 400));
    }

    const user = await User.findById(ownerRequest.user).setOptions({ includeInactive: true });
    if (!user) {
        return next(new APIError('errors.userNotFound', 404));
    }

    const advertisement = await Advertisement.findById(ownerRequest.advertisement);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    if (user.role !== 'admin' && user.role !== 'owner' && user.role !== 'advertiser') {
        user.role = 'owner';
    }
    user.active = true;
    user.isEmailVerified = true;
    await user.save({ validateBeforeSave: false });

    advertisement.status = 'published';
    advertisement.active = true;
    advertisement.owner = user._id;
    await advertisement.save();

    ownerRequest.status = 'approved';
    ownerRequest.reviewedBy = req.user._id;
    ownerRequest.reviewedAt = new Date();
    if (req.body.notes) ownerRequest.notes = String(req.body.notes).trim();
    await ownerRequest.save();

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'user', select: 'name email phone role active isEmailVerified' })
        .populate({ path: 'advertisement', populate: POPULATE_AD })
        .populate({ path: 'reviewedBy', select: 'name email' });

    const locale = req.locale === 'ar' || req.headers['accept-language']?.startsWith('ar') ? 'ar' : 'en';
    sendOwnerRequestApprovedEmail(
        user.email,
        user.name,
        advertisement.title || advertisement.titleAr,
        locale,
    ).catch(console.error);

    SuccessResponse.ok(res, {
        message: req.t('messages.ownerRequestApproved'),
        data: { request: await formatRequest(populated, req) },
    });
};

exports.reject = async (req, res, next) => {
    const ownerRequest = await OwnerRegistrationRequest.findById(req.params.id);
    if (!ownerRequest) {
        return next(new APIError('errors.ownerRequestNotFound', 404));
    }
    if (ownerRequest.status !== 'pending') {
        return next(new APIError('errors.ownerRequestNotPending', 400));
    }

    const user = await User.findById(ownerRequest.user).setOptions({ includeInactive: true });
    const advertisement = await Advertisement.findById(ownerRequest.advertisement);

    const reason = req.body.rejectionReason ? String(req.body.rejectionReason).trim() : '';

    ownerRequest.status = 'rejected';
    ownerRequest.rejectionReason = reason;
    ownerRequest.reviewedBy = req.user._id;
    ownerRequest.reviewedAt = new Date();
    if (req.body.notes) ownerRequest.notes = String(req.body.notes).trim();
    await ownerRequest.save();

    if (advertisement) {
        advertisement.status = 'archived';
        advertisement.active = false;
        await advertisement.save();
    }

    if (user) {
        const locale = req.locale === 'ar' || req.headers['accept-language']?.startsWith('ar') ? 'ar' : 'en';
        sendOwnerRequestRejectedEmail(user.email, user.name, reason, locale).catch(console.error);
    }

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'user', select: 'name email phone role active isEmailVerified' })
        .populate({ path: 'advertisement', populate: POPULATE_AD })
        .populate({ path: 'reviewedBy', select: 'name email' });

    SuccessResponse.ok(res, {
        message: req.t('messages.ownerRequestRejected'),
        data: { request: await formatRequest(populated, req) },
    });
};