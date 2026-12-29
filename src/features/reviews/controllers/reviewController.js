const mongoose = require('mongoose');
const Review = require('../models/reviewModel');
const Booking = require('../../bookings/models/bookingModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const {
    canReviewBooking,
    presentReview,
    presentEligibleBooking,
    listingReviewSummary,
    refreshListingRating,
    createReview,
    skipReview,
    approveReview,
    rejectReview,
    PUBLIC_REVIEW_MATCH,
} = require('../reviewService');

const paging = (query) => {
    let page = parseInt(query.page, 10);
    let limit = parseInt(query.limit, 10);
    if (!Number.isFinite(page) || page < 1) page = 1;
    if (!Number.isFinite(limit) || limit < 1) limit = 20;
    limit = Math.min(limit, 50);
    return { page, limit, skip: (page - 1) * limit };
};

exports.create = async (req, res, next) => {
    try {
        const result = await createReview({ user: req.user, body: req.body || {} });
        SuccessResponse.created(res, {
            message: req.t('messages.reviewPending'),
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

exports.skip = async (req, res, next) => {
    try {
        const result = await skipReview({ user: req.user, body: req.body || {} });
        SuccessResponse.ok(res, {
            message: req.t('messages.reviewSkipped'),
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

exports.listForListing = async (req, res, next) => {
    try {
        const advertisementId = req.params.id || req.params.advertisementId;
        if (!mongoose.Types.ObjectId.isValid(advertisementId)) {
            return next(new APIError('errors.invalidAdvertisementId', 400));
        }

        const ad = await Advertisement.findById(advertisementId).select('ratingAverage ratingCount active status');
        if (!ad) return next(new APIError('errors.advertisementNotFound', 404));

        const { page, limit, skip } = paging(req.query);
        const filter = { advertisement: advertisementId, ...PUBLIC_REVIEW_MATCH };
        const [reviews, total] = await Promise.all([
            Review.find(filter).populate('user', 'name avatar').sort({ createdAt: -1 }).skip(skip).limit(limit),
            Review.countDocuments(filter),
        ]);

        SuccessResponse.ok(res, {
            results: reviews.length,
            total,
            page,
            totalPages: Math.ceil(total / limit) || 1,
            data: {
                ratingAverage: ad.ratingAverage || 0,
                ratingCount: ad.ratingCount || 0,
                reviews: reviews.map(presentReview),
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.listMine = async (req, res, next) => {
    try {
        const { page, limit, skip } = paging(req.query);
        const filter = { user: req.user._id };
        const [reviews, total] = await Promise.all([
            Review.find(filter).populate('user', 'name avatar').sort({ createdAt: -1 }).skip(skip).limit(limit),
            Review.countDocuments(filter),
        ]);

        SuccessResponse.ok(res, {
            results: reviews.length,
            total,
            page,
            totalPages: Math.ceil(total / limit) || 1,
            data: { reviews: reviews.map(presentReview) },
        });
    } catch (err) {
        next(err);
    }
};

exports.eligible = async (req, res, next) => {
    try {
        const bookings = await Booking.find({
            user: req.user._id,
            status: { $in: ['confirmed', 'completed'] },
            reviewSkipped: { $ne: true },
            reviewClosed: { $ne: true },
        })
            .populate('advertisement', 'title titleAr image location locationAr address addressAr ratingAverage ratingCount')
            .populate('room', 'title titleAr image images')
            .sort({ endDate: -1 });

        const reviewedIds = new Set(
            (await Review.find({ user: req.user._id }).select('booking')).map((item) => String(item.booking))
        );

        const items = bookings
            .filter((booking) => canReviewBooking(booking) && !booking.reviewSkipped && !booking.reviewClosed && !reviewedIds.has(String(booking._id)))
            .map(presentEligibleBooking);

        SuccessResponse.ok(res, {
            results: items.length,
            data: { bookings: items },
        });
    } catch (err) {
        next(err);
    }
};

exports.listAdmin = async (req, res, next) => {
    try {
        const { page, limit, skip } = paging(req.query);
        const filter = {};
        if (req.query.advertisement && mongoose.Types.ObjectId.isValid(req.query.advertisement)) {
            filter.advertisement = req.query.advertisement;
        }
        if (req.user?.role !== 'admin') {
            filter.owner = req.user._id;
        }
        if (['pending', 'approved', 'rejected'].includes(req.query.status)) {
            filter.status = req.query.status;
        } else {
            filter.status = { $ne: 'rejected' };
        }

        const [reviews, total] = await Promise.all([
            Review.find(filter)
                .populate('user', 'name avatar email')
                .populate('advertisement', 'title titleAr image')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            Review.countDocuments(filter),
        ]);

        SuccessResponse.ok(res, {
            results: reviews.length,
            total,
            page,
            totalPages: Math.ceil(total / limit) || 1,
            data: {
                reviews: reviews.map((doc) => {
                    const item = presentReview(doc);
                    const ad = doc.advertisement && typeof doc.advertisement === 'object' ? doc.advertisement : null;
                    item.listing = ad
                        ? { id: ad._id, title: ad.title, titleAr: ad.titleAr, image: ad.image }
                        : { id: doc.advertisement };
                    return item;
                }),
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.removeAdmin = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return next(new APIError('errors.invalidReviewId', 400));
        }
        const review = await Review.findById(req.params.id);
        if (!review) return next(new APIError('errors.reviewNotFound', 404));
        if (req.user?.role !== 'admin') return next(new APIError('errors.forbidden', 403));

        const advertisementId = review.advertisement;
        const bookingId = review.booking;
        await review.deleteOne();
        if (bookingId) {
            await Booking.updateOne({ _id: bookingId }, { $set: { reviewClosed: true } });
        }
        const summary = await refreshListingRating(advertisementId);

        SuccessResponse.ok(res, {
            message: req.t('messages.reviewDeleted'),
            data: summary,
        });
    } catch (err) {
        next(err);
    }
};

exports.approve = async (req, res, next) => {
    try {
        const result = await approveReview({ user: req.user, reviewId: req.params.id });
        SuccessResponse.ok(res, {
            message: req.t('messages.reviewApproved'),
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

exports.reject = async (req, res, next) => {
    try {
        const result = await rejectReview({ user: req.user, reviewId: req.params.id });
        SuccessResponse.ok(res, {
            message: req.t('messages.reviewRejected'),
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

exports.listingReviewSummary = listingReviewSummary;
