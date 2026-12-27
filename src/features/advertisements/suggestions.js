const Advertisement = require('./models/advertisementModel');
const { isPublicListing } = require('../search/listingSearch');
const { listingTypeKey, bookingTypeOf, isAccommodation } = require('../bookings/listingType');
const { resolveBooking } = require('../bookings/bookingMode');
const { tripWindow, isBookableDuring } = require('../bookings/services/bookingService');

const PER_TYPE = 3;
const FETCH_CAP = 80;

const sameId = (left, right) => String(left || '') === String(right || '');

const scoreListing = (ad, current) => {
    let score = 0;
    if (current.city && sameId(ad.city, current.city)) score += 2;
    if (current.region && sameId(ad.region, current.region)) score += 1;
    return score;
};

const takeVaried = (groups, limit) => {
    const picked = [];
    let added = true;
    while (picked.length < limit && added) {
        added = false;
        groups.forEach((group) => {
            if (!group.length || picked.length >= limit) return;
            picked.push(group.shift());
            added = true;
        });
    }
    return picked;
};

const findSuggestions = async (adId, query = {}) => {
    const current = await Advertisement.findById(adId)
        .select('type unitType isHotel city region active status pricing tickets');
    if (!current || !isPublicListing(current)) return null;

    const typeKey = listingTypeKey(current);
    const stayListing = isAccommodation(current);
    const hasDates = Boolean(query.startDate && query.endDate);
    const window = hasDates ? tripWindow(query) : null;
    const limit = Math.min(12, Math.max(1, Number(query.limit) || 8));

    const candidates = await Advertisement.find({
        _id: { $ne: current._id },
        active: { $ne: false },
        status: { $nin: ['draft', 'pending', 'archived'] },
    })
        .select('type unitType isHotel city region pricing tickets')
        .limit(FETCH_CAP)
        .lean();

    const ranked = [];
    for (let i = 0; i < candidates.length; i += 1) {
        const ad = candidates[i];
        if (listingTypeKey(ad) === typeKey) continue;
        if (stayListing && isAccommodation(ad)) continue;
        if (window && isAccommodation(ad) && !(await isBookableDuring(ad, window.start, window.end))) continue;
        ranked.push(ad);
    }

    ranked.sort((a, b) => scoreListing(b, current) - scoreListing(a, current));

    const groups = new Map();
    ranked.forEach((ad) => {
        const key = listingTypeKey(ad);
        if (!groups.has(key)) groups.set(key, []);
        const group = groups.get(key);
        if (group.length < PER_TYPE) group.push(ad);
    });

    const picked = takeVaried([...groups.values()], limit);

    return {
        advertisementId: current._id,
        typeKey,
        bookingType: bookingTypeOf(current),
        excludesAccommodation: stayListing,
        stay: window ? { startDate: window.start, endDate: window.end } : null,
        suggestions: picked.map((ad) => ({
            id: ad._id,
            typeKey: listingTypeKey(ad),
            bookingType: bookingTypeOf(ad),
            bookingMode: resolveBooking(ad).mode,
        })),
    };
};

module.exports = { findSuggestions };
