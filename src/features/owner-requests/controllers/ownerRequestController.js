const mongoose = require('mongoose');
const OwnerRegistrationRequest = require('../models/ownerRegistrationRequestModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const User = require('../../auth/models/userModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { createPendingAdvertisement } = require('../services/createPendingAdvertisement');
const { presentOne } = require('../../advertisements/controllers/advertisementController');
const OwnerListingContactVerification = require('../models/ownerListingContactVerificationModel');
const {
    sendOwnerListingContactOtpEmail,
    sendOwnerRequestPendingEmail,
    sendOwnerRequestApprovedEmail,
    sendOwnerRequestRejectedEmail,
} = require('../../../utils/sendEmail');
const {
    hashToken,
    otpExpiresAt,
    verificationExpiresAt,
    generateOtp,
    generateVerificationToken,
    normalizeContactEmail,
    isValidEmail,
} = require('../utils/ownerContactVerification');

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
        contactEmail: obj.contactEmail || null,
    };
    delete obj.ownerName;
    delete obj.ownerEmail;
    delete obj.ownerPhone;
    delete obj.contactEmail;
    delete obj.contactEmailVerified;

    if (obj.ownerUser && typeof obj.ownerUser === 'object' && (obj.ownerUser._id || obj.ownerUser.id)) {
        obj.dashboardAccount.userId = obj.ownerUser._id || obj.ownerUser.id;
    } else if (obj.ownerUser) {
        obj.dashboardAccount.userId = obj.ownerUser;
    }

    obj.requestKind = obj.requestKind || (obj.dashboardAccount.userId ? 'additional_listing' : 'new_owner');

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

exports.sendContactOtp = async (req, res, next) => {
    const contactEmail = normalizeContactEmail(req.body.contactEmail);
    if (!contactEmail || !isValidEmail(contactEmail)) {
        return next(new APIError('errors.ownerContactEmailInvalid', 400));
    }

    const otp = generateOtp();
    const locale = req.locale === 'ar' || req.headers['accept-language']?.startsWith('ar') ? 'ar' : 'en';

    try {
        await sendOwnerListingContactOtpEmail(contactEmail, otp, locale);
    } catch (err) {
        console.error('[sendContactOtp] SMTP error:', err);
        return next(new APIError('errors.emailSendFailed', 500));
    }

    await OwnerListingContactVerification.findOneAndUpdate(
        { contactEmail },
        {
            contactEmail,
            otpHash: hashToken(otp),
            otpExpires: otpExpiresAt(),
            verificationTokenHash: null,
            verificationExpires: null,
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    SuccessResponse.ok(res, {
        message: req.t('messages.ownerContactOtpSent'),
        data: { contactEmail, expiresInMinutes: 10 },
    });
};

exports.verifyContactOtp = async (req, res, next) => {
    const contactEmail = normalizeContactEmail(req.body.contactEmail);
    const otp = req.body.otp ? String(req.body.otp).trim() : '';

    if (!contactEmail || !otp) {
        return next(new APIError('errors.missingFields', 400));
    }

    const record = await OwnerListingContactVerification.findOne({ contactEmail })
        .select('+otpHash +otpExpires');

    if (
        !record
        || !record.otpHash
        || record.otpHash !== hashToken(otp)
        || !record.otpExpires
        || record.otpExpires < new Date()
    ) {
        return next(new APIError('errors.invalidOrExpiredOtp', 400));
    }

    const rawToken = generateVerificationToken();
    record.otpHash = undefined;
    record.otpExpires = undefined;
    record.verificationTokenHash = hashToken(rawToken);
    record.verificationExpires = verificationExpiresAt();
    await record.save();

    SuccessResponse.ok(res, {
        message: req.t('messages.ownerContactVerified'),
        data: {
            contactEmail,
            contactVerificationToken: rawToken,
            expiresInMinutes: 30,
        },
    });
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
        contactEmail: app.contactEmail,
        contactEmailVerified: true,
        ownerPasswordPending: app.ownerPassword,
        advertisement: advertisement._id,
        status: 'pending',
        requestKind: 'new_owner',
    });

    if (req.contactVerificationRecordId) {
        await OwnerListingContactVerification.findByIdAndDelete(req.contactVerificationRecordId);
    }

    const locale = req.locale === 'ar' || req.headers['accept-language']?.startsWith('ar') ? 'ar' : 'en';
    sendOwnerRequestPendingEmail(
        app.contactEmail,
        app.ownerName,
        advertisement.title || advertisement.titleAr,
        locale,
    ).catch(console.error);

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'advertisement', populate: POPULATE_AD });

    SuccessResponse.created(res, {
        message: req.t('messages.ownerRequestSubmitted'),
        data: {
            request: await formatRequest(populated, req),
        },
    });
};

exports.submitAdditional = async (req, res, next) => {
    if (!req.user || !['owner', 'advertiser'].includes(req.user.role)) {
        return next(new APIError('errors.forbidden', 403));
    }

    let advertisement;
    try {
        advertisement = await createPendingAdvertisement(req);
    } catch (err) {
        return next(err);
    }

    let ownerRequest;
    try {
        ownerRequest = await OwnerRegistrationRequest.create({
            ownerName: req.user.name || 'صاحب الإعلان',
            ownerEmail: req.user.email,
            ownerPhone: req.user.phone || null,
            contactEmail: req.user.contactEmail || req.user.email,
            contactEmailVerified: true,
            ownerUser: req.user._id,
            advertisement: advertisement._id,
            status: 'pending',
            requestKind: 'additional_listing',
        });
    } catch (err) {
        advertisement.status = 'archived';
        advertisement.active = false;
        await advertisement.save();
        return next(err);
    }

    const locale = req.locale === 'ar' || req.headers['accept-language']?.startsWith('ar') ? 'ar' : 'en';
    const notifyEmail = req.user.contactEmail || req.user.email;
    sendOwnerRequestPendingEmail(
        notifyEmail,
        req.user.name,
        advertisement.title || advertisement.titleAr,
        locale,
    ).catch(console.error);

    const populated = await OwnerRegistrationRequest.findById(ownerRequest._id)
        .populate({ path: 'ownerUser', select: 'name email phone role active' })
        .populate({ path: 'advertisement', populate: POPULATE_AD });

    SuccessResponse.created(res, {
        message: req.t('messages.ownerListingRequestSubmitted'),
        data: {
            request: await formatRequest(populated, req),
        },
    });
};

exports.getMine = async (req, res, next) => {
    try {
        if (!req.user || !['owner', 'advertiser'].includes(req.user.role)) {
            return next(new APIError('errors.forbidden', 403));
        }

        const requests = await OwnerRegistrationRequest.find({
            $or: [
                { ownerUser: req.user._id },
                { ownerEmail: req.user.email },
            ],
        })
            .populate({ path: 'ownerUser', select: 'name email phone role active' })
            .populate({ path: 'advertisement', populate: POPULATE_AD })
            .populate({ path: 'reviewedBy', select: 'name email' })
            .sort({ createdAt: -1 });

        const formatted = await Promise.all(requests.map((r) => formatRequest(r, req)));

        SuccessResponse.ok(res, {
            results: formatted.length,
            data: { requests: formatted },
        });
    } catch (err) {
        next(err);
    }
};

exports.getAll = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const unbounded = req.query.limit === '0' || req.query.limit === 'all';
        const limit = unbounded ? 0 : Math.min(parseInt(req.query.limit, 10) || 50, 100);
        const skip = unbounded ? 0 : (page - 1) * limit;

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
                { contactEmail: regex },
                { ownerPhone: regex },
                { advertisement: { $in: ads.map((a) => a._id) } },
            ];
        }

        const total = await OwnerRegistrationRequest.countDocuments(filter);
        let requestsQuery = OwnerRegistrationRequest.find(filter)
            .populate({ path: 'ownerUser', select: 'name email phone role active' })
            .populate({ path: 'advertisement', populate: POPULATE_AD })
            .populate({ path: 'reviewedBy', select: 'name email' })
            .sort({ createdAt: -1 })
            .skip(skip);
        if (!unbounded) requestsQuery = requestsQuery.limit(limit);
        const requests = await requestsQuery;

        const formatted = await Promise.all(requests.map((r) => formatRequest(r, req)));

        SuccessResponse.ok(res, {
            results: formatted.length,
            total,
            page,
            totalPages: unbounded ? 1 : (Math.ceil(total / limit) || 1),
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

    const advertisement = await Advertisement.findById(ownerRequest.advertisement);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    const isAdditional = ownerRequest.requestKind === 'additional_listing' || Boolean(ownerRequest.ownerUser);
    let ownerUser = null;

    if (isAdditional) {
        ownerUser = ownerRequest.ownerUser
            ? await User.findById(ownerRequest.ownerUser).setOptions({ includeInactive: true })
            : await User.findOne({ email: ownerRequest.ownerEmail }).setOptions({ includeInactive: true });
        if (!ownerUser) {
            return next(new APIError('errors.ownerNotFound', 404));
        }
    } else {
        if (!ownerRequest.ownerPasswordPending) {
            return next(new APIError('errors.ownerDashboardPasswordMissing', 400));
        }

        ownerUser = await User.findOne({ email: ownerRequest.ownerEmail }).setOptions({ includeInactive: true });
        if (ownerUser) {
            return next(new APIError('errors.ownerDashboardEmailTaken', 400));
        }

        ownerUser = await User.create({
            name: ownerRequest.ownerName,
            email: ownerRequest.ownerEmail,
            contactEmail: ownerRequest.contactEmail || null,
            password: ownerRequest.ownerPasswordPending,
            phone: ownerRequest.ownerPhone,
            role: 'owner',
            provider: 'local',
            active: true,
            isEmailVerified: true,
        });
    }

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
    const notifyEmail = ownerRequest.contactEmail || ownerRequest.ownerEmail;
    sendOwnerRequestApprovedEmail(
        notifyEmail,
        ownerRequest.ownerName,
        advertisement.title || advertisement.titleAr,
        ownerUser.email,
        locale,
        isAdditional,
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
    const notifyEmail = ownerRequest.contactEmail || ownerRequest.ownerEmail;
    sendOwnerRequestRejectedEmail(
        notifyEmail,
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