const { cairoDay, addDays, zonedDate } = require('../bookings/cairoTime');

const CANCELLED = new Set(['cancelled', 'canceled', 'cancel', '0', 'black']);
const PENDING = new Set(['request', 'inquiry', 'enquiry', 'new', '2']);

const text = (value) => (value === undefined || value === null ? '' : String(value).trim());

const asDate = (value) => {
    if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
    const raw = text(value);
    if (!raw) return null;
    const parsed = new Date(raw);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const nightDate = (value) => {
    const raw = text(value);
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const date = asDate(value);
    return date ? cairoDay(date) : '';
};

const kubaStatusFromBeds24 = (status) => {
    const key = text(status).toLowerCase();
    if (CANCELLED.has(key)) return 'cancelled';
    if (PENDING.has(key)) return 'pending';
    return 'confirmed';
};

const beds24StatusFromKuba = (status) => (text(status) === 'cancelled' ? 'cancelled' : 'confirmed');

const stayWindowFromKuba = (booking) => {
    const start = asDate(booking.startDate);
    const end = asDate(booking.endDate);
    if (!start || !end) return null;
    return {
        arrival: cairoDay(start),
        departure: cairoDay(end),
    };
};

const stayWindowFromBeds24 = (payload = {}) => {
    const arrival = nightDate(payload.arrival || payload.firstNight || payload.startDate);
    const departure = nightDate(payload.departure || payload.lastNight || payload.endDate);
    if (!arrival || !departure) return null;
    const start = zonedDate(arrival, '00:00');
    const end = zonedDate(departure, '00:00') || zonedDate(addDays(arrival, 1), '00:00');
    if (!start || !end || !(end > start)) return null;
    return { arrival, departure, start, end };
};

const guestFromBeds24 = (payload = {}) => {
    const firstName = text(payload.firstName || payload.guestFirstName);
    const lastName = text(payload.lastName || payload.guestName);
    const fullName = text(payload.guestName) || [firstName, lastName].filter(Boolean).join(' ');
    return {
        adults: Number(payload.numAdult || payload.adults) || 1,
        children: Number(payload.numChild || payload.children) || 0,
        rooms: 1,
        bookingFor: 'someone_else',
        email: text(payload.email).toLowerCase(),
        phone: text(payload.phone || payload.mobile),
        firstName,
        lastName,
        fullName,
    };
};

const extractBookingPayload = (body = {}) => {
    if (body.booking && typeof body.booking === 'object') return body.booking;
    if (Array.isArray(body.data) && body.data[0]) return body.data[0];
    return body;
};

const extractInventoryPayload = (body = {}) => ({
    roomId: Number(body.roomId || body.roomid) || 0,
    propertyId: Number(body.propId || body.propertyId || body.propid) || 0,
    action: text(body.action || 'SYNC_ROOM'),
});

const outboundBookingBody = ({ booking, mapping, guest }) => {
    const window = stayWindowFromKuba(booking);
    if (!window) return null;
    const payload = {
        roomId: mapping.roomId,
        propertyId: mapping.propertyId,
        arrival: window.arrival,
        departure: window.departure,
        numAdult: Number(guest?.adults) || 1,
        numChild: Number(guest?.children) || 0,
        firstName: text(guest?.firstName) || 'KUBA',
        lastName: text(guest?.lastName || guest?.fullName) || 'Guest',
        email: text(guest?.email) || 'noreply@kuba-app.com',
        phone: text(guest?.phone),
        price: Number(booking.totalPrice) || 0,
        status: beds24StatusFromKuba(booking.status),
        referer: 'KUBA',
        comments: booking.reference || '',
        allowWebhooks: false,
    };
    if (booking.channel?.bookingId) payload.id = Number(booking.channel.bookingId);
    return payload;
};

module.exports = {
    kubaStatusFromBeds24,
    beds24StatusFromKuba,
    stayWindowFromKuba,
    stayWindowFromBeds24,
    guestFromBeds24,
    extractBookingPayload,
    extractInventoryPayload,
    outboundBookingBody,
};
