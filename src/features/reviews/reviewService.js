const mongoose = require('mongoose');
const Review = require('./models/reviewModel');
const Advertisement = require('../advertisements/models/advertisementModel');
const Booking = require('../bookings/models/bookingModel');
const APIError = require('../../utils/apiError');
const { getImageUrl } = require('../../utils/imageUrl');

const CATEGORY_KEYS = ['cleanliness', 'accuracy', 'checkIn', 'communication', 'location', 'value'];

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
        { $match: { advertisement: new mongoose.Types.ObjectId(String(advertisementId)) } },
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

const listingReviewSummary = async (advertisementId, { limit = 3 } = {}) => {
    const ad = await Advertisement.findById(advertisementId).select('ratingAverage ratingCount');
    const reviews = await Review.find({ advertisement: advertisementId })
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
    };

    CATEGORY_KEYS.forEach((key) => {
        const parsed = parseScore(body[key], false);
        if (parsed.invalid) throw new APIError('validation.invalidRating', 400);
        if (parsed.value !== undefined) payload[key] = parsed.value;
    });

    const review = await Review.create(payload);
    const summary = await refreshListingRating(advertisement._id);
    const populated = await Review.findById(review._id).populate('user', 'name avatar');
    return { review: presentReview(populated), summary };
};

module.exports = {
    CATEGORY_KEYS,
    canReviewBooking,
    presentReview,
    listingReviewSummary,
    refreshListingRating,
    createReview,
};
