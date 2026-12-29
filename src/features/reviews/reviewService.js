const mongoose = require('mongoose');
const Review = require('./models/reviewModel');
const Advertisement = require('../advertisements/models/advertisementModel');
const Booking = require('../bookings/models/bookingModel');
require('../rooms/models/roomModel');
const APIError = require('../../utils/apiError');
const { getImageUrl } = require('../../utils/imageUrl');

const CATEGORY_KEYS = ['cleanliness', 'accuracy', 'checkIn', 'communication', 'location', 'value'];
const PUBLIC_REVIEW_MATCH = { status: { $nin: ['pending', 'rejected'] } };

const isValidId = (value) => mongoose.Types.ObjectId.isValid(value);

const stayEnded = (booking) => {
    const end = new Date(booking.endDate).getTime();
    return Number.isFinite(end) && end <= Date.now();
};

const canReviewBooking = (booking) => {
    if (!booking) return false;
    if (booking.status === 'cancelled') return false;
    if (booking.status === 'completed') return true;
    return booking.status === 'confirmed' && stayEnded(booking);
};

const parseScore = (value, required) => {
    if (value === undefined || value === null || value === '') {
        if (required) return { invalid: true };
        return { value: undefined };
    }
    const num = Number(value);
    if (!Number.isInteger(num) || num < 1 || num > 5) return { invalid: true };
    return { value: num };
};

const refreshListingRating = async (advertisementId) => {
    const [stats] = await Review.aggregate([
        { $match: { advertisement: new mongoose.Types.ObjectId(String(advertisementId)), ...PUBLIC_REVIEW_MATCH } },
        {
            $group: {
                _id: '$advertisement',
                ratingAverage: { $avg: '$rating' },
                ratingCount: { $sum: 1 },
            },
        },
    ]);

    const ratingAverage = stats ? Math.round(stats.ratingAverage * 10) / 10 : 0;
    const ratingCount = stats ? stats.ratingCount : 0;
    await Advertisement.updateOne(
        { _id: advertisementId },
        { $set: { ratingAverage, ratingCount } }
    );
    return { ratingAverage, ratingCount };
};

const presentReview = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    const user = obj.user && typeof obj.user === 'object' ? obj.user : null;
    return {
        id: obj.id || obj._id,
        advertisement: obj.advertisement?._id || obj.advertisement,
        booking: obj.booking?._id || obj.booking,
        rating: obj.rating,
        comment: obj.comment || '',
        cleanliness: obj.cleanliness ?? null,
        accuracy: obj.accuracy ?? null,
        checkIn: obj.checkIn ?? null,
        communication: obj.communication ?? null,
        location: obj.location ?? null,
        value: obj.value ?? null,
        status: obj.status || 'approved',
        createdAt: obj.createdAt,
        guest: user
            ? {
                id: user._id || user.id,
                name: user.name || '',
                avatar: user.avatar ? getImageUrl(user.avatar) : '',
            }
            : { id: obj.user, name: '', avatar: '' },
    };
};

const imageUrl = (value) => (value ? (getImageUrl(value) || '') : '');

const populatedDoc = (value) => (
    value && typeof value === 'object' && !(value instanceof mongoose.Types.ObjectId) ? value : null
);

const presentEligibleBooking = (booking) => {
    const ad = populatedDoc(booking.advertisement);
    const room = populatedDoc(booking.room);
    const snap = booking.staySnapshot || {};
    const image = imageUrl(snap.image || room?.image || room?.images?.[0] || ad?.image || '');
    const title = snap.propertyTitle || snap.title || ad?.title || '';
    const titleAr = snap.propertyTitleAr || snap.titleAr || ad?.titleAr || '';
    const location = ad?.location || ad?.address || '';
    const locationAr = ad?.locationAr || ad?.addressAr || '';

    return {
        bookingId: booking._id,
        reference: booking.reference || '',
        status: booking.status,
        startDate: booking.startDate,
        endDate: booking.endDate,
        image,
        title,
        titleAr,
        location,
        locationAr,
        advertisement: ad
            ? {
                id: ad._id || ad.id,
                title: ad.title || title,
                titleAr: ad.titleAr || titleAr,
                image: imageUrl(ad.image) || image,
                location,
                locationAr,
                ratingAverage: ad.ratingAverage || 0,
                ratingCount: ad.ratingCount || 0,
            }
            : { id: booking.advertisement || null },
        room: room
            ? {
                id: room._id || room.id,
                title: room.title || snap.title || '',
                titleAr: room.titleAr || snap.titleAr || '',
                image: imageUrl(room.image || room.images?.[0] || ''),
            }
            : null,
    };
};

const listingReviewSummary = async (advertisementId, { limit = 3 } = {}) => {
    const ad = await Advertisement.findById(advertisementId).select('ratingAverage ratingCount');
    const reviews = await Review.find({ advertisement: advertisementId, ...PUBLIC_REVIEW_MATCH })
        .populate('user', 'name avatar')
        .sort({ createdAt: -1 })
        .limit(limit);

    return {
        ratingAverage: ad?.ratingAverage || 0,
        ratingCount: ad?.ratingCount || 0,
        reviews: reviews.map(presentReview),
    };
};

const createReview = async ({ user, body }) => {
    const bookingId = body.bookingId || body.booking;
    if (!isValidId(bookingId)) throw new APIError('errors.invalidBookingId', 400);

    const ratingParsed = parseScore(body.rating, true);
    if (ratingParsed.invalid) throw new APIError('validation.invalidRating', 400);

    const booking = await Booking.findById(bookingId);
    if (!booking) throw new APIError('errors.bookingNotFound', 404);
    if (String(booking.user) !== String(user._id)) throw new APIError('errors.forbidden', 403);
    if (!canReviewBooking(booking)) throw new APIError('errors.reviewNotAllowed', 400);
    if (booking.reviewClosed) throw new APIError('errors.reviewAlreadyExists', 400);

    const existing = await Review.findOne({ booking: booking._id });
    if (existing) throw new APIError('errors.reviewAlreadyExists', 400);

    const advertisement = await Advertisement.findById(booking.advertisement).select('owner');
    if (!advertisement) throw new APIError('errors.advertisementNotFound', 404);

    const payload = {
        advertisement: advertisement._id,
        booking: booking._id,
        user: user._id,
        owner: advertisement.owner || null,
        rating: ratingParsed.value,
        comment: String(body.comment || '').trim().slice(0, 2000),
        status: 'pending',
    };

    CATEGORY_KEYS.forEach((key) => {
        const parsed = parseScore(body[key], false);
        if (parsed.invalid) throw new APIError('validation.invalidRating', 400);
        if (parsed.value !== undefined) payload[key] = parsed.value;
    });

    const review = await Review.create(payload);
    const listing = await Advertisement.findById(advertisement._id).select('ratingAverage ratingCount');
    const populated = await Review.findById(review._id).populate('user', 'name avatar');
    return {
        review: presentReview(populated),
        summary: {
            ratingAverage: listing?.ratingAverage || 0,
            ratingCount: listing?.ratingCount || 0,
        },
    };
};

const canModerateReview = (user, review) => {
    if (!user || !review) return false;
    if (user.role === 'admin') return true;
    return Boolean(review.owner) && String(review.owner) === String(user._id);
};

const approveReview = async ({ user, reviewId }) => {
    if (!isValidId(reviewId)) throw new APIError('errors.invalidReviewId', 400);
    const review = await Review.findById(reviewId);
    if (!review) throw new APIError('errors.reviewNotFound', 404);
    if (!canModerateReview(user, review)) throw new APIError('errors.forbidden', 403);
    if (review.status === 'rejected') throw new APIError('errors.reviewNotFound', 404);
    if (review.status !== 'approved') {
        review.status = 'approved';
        review.reviewedAt = new Date();
        review.reviewedBy = user._id;
        await review.save();
    }
    const summary = await refreshListingRating(review.advertisement);
    const populated = await Review.findById(review._id).populate('user', 'name avatar');
    return { review: presentReview(populated), summary };
};

const rejectReview = async ({ user, reviewId }) => {
    if (!isValidId(reviewId)) throw new APIError('errors.invalidReviewId', 400);
    const review = await Review.findById(reviewId);
    if (!review) throw new APIError('errors.reviewNotFound', 404);
    if (!canModerateReview(user, review)) throw new APIError('errors.forbidden', 403);

    const advertisementId = review.advertisement;
    const bookingId = review.booking;
    await review.deleteOne();
    if (bookingId) {
        await Booking.updateOne(
            { _id: bookingId },
            { $set: { reviewClosed: true } }
        );
    }
    const summary = await refreshListingRating(advertisementId);
    return { summary };
};

const skipReview = async ({ user, body }) => {
    const bookingId = body.bookingId || body.booking;
    if (!isValidId(bookingId)) throw new APIError('errors.invalidBookingId', 400);

    const booking = await Booking.findById(bookingId);
    if (!booking) throw new APIError('errors.bookingNotFound', 404);
    if (String(booking.user) !== String(user._id)) throw new APIError('errors.forbidden', 403);
    if (!canReviewBooking(booking)) throw new APIError('errors.reviewNotAllowed', 400);

    const existing = await Review.findOne({ booking: booking._id });
    if (existing) throw new APIError('errors.reviewAlreadyExists', 400);

    if (!booking.reviewSkipped) {
        booking.reviewSkipped = true;
        booking.reviewSkippedAt = new Date();
        await booking.save();
    }

    return {
        bookingId: booking._id,
        reviewSkipped: true,
    };
};

module.exports = {
    CATEGORY_KEYS,
    PUBLIC_REVIEW_MATCH,
    canReviewBooking,
    presentReview,
    presentEligibleBooking,
    listingReviewSummary,
    refreshListingRating,
    createReview,
    skipReview,
    approveReview,
    rejectReview,
};
