const BOOKING_TYPES = ['hotel', 'chalet', 'yacht', 'golf_car', 'apartment', 'villa', 'theme_park'];
const ACCOMMODATION_TYPES = new Set(['hotel', 'chalet', 'apartment', 'villa']);

const idOf = (value) => {
    if (!value) return '';
    if (typeof value === 'object') return String(value._id || value.id || '');
    return String(value);
};

const listingTypeKey = (ad) => {
    if (!ad) return '';
    if (ad.isHotel) return 'hotel';
    const unitType = idOf(ad.unitType);
    if (unitType) return `unit:${unitType}`;
    const type = String(ad.type || 'general').trim().toLowerCase();
    return `type:${type || 'general'}`;
};

const bookingTypeOf = (ad) => {
    if (!ad) return 'general';
    if (ad.isHotel) return 'hotel';
    const type = String(ad.type || '').toLowerCase();
    if (type.includes('golf')) return 'golf_car';
    if (type.includes('theme_park') || type.includes('amusement') || type.includes('dream')) return 'theme_park';
    return BOOKING_TYPES.includes(type) ? type : 'general';
};

const isAccommodation = (ad) => {
    if (!ad) return false;
    const type = bookingTypeOf(ad);
    if (type === 'yacht' || type === 'golf_car' || type === 'theme_park') return false;
    if (ad.isHotel || ACCOMMODATION_TYPES.has(type)) return true;
    const unit = ad.pricing?.pricingUnit || 'per_night';
    return unit === 'per_night' || unit === 'per_day';
};

const isInsideWindow = (start, end, tripStart, tripEnd) => (
    start instanceof Date
    && end instanceof Date
    && tripStart instanceof Date
    && tripEnd instanceof Date
    && start >= tripStart
    && end <= tripEnd
);

module.exports = {
    listingTypeKey,
    bookingTypeOf,
    isAccommodation,
    isInsideWindow,
};
