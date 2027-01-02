const Booking = require('../bookings/models/bookingModel');
const { nextReference, staySnapshotFor } = require('../bookings/services/bookingService');
const Advertisement = require('../advertisements/models/advertisementModel');
const Room = require('../rooms/models/roomModel');
const { bookingTypeOf } = require('../bookings/listingType');
const { snapshotCancellationPolicy } = require('../policies/policyService');
const { beds24Config, isConfigured } = require('./config');
const { canCallLive, postBookings } = require('./beds24Client');
const { writeLog } = require('./syncLog');
const { mappingEligible, findMappingForListing, findMappingByRoomId } = require('./mappingService');
const { getChannelUser } = require('./channelUser');
const {
    extractBookingPayload,
    guestFromBeds24,
    kubaStatusFromBeds24,
    outboundBookingBody,
    stayWindowFromBeds24,
} = require('./bookingMap');

const markChannel = (booking, extra = {}) => {
    booking.channel = {
        ...(booking.channel ? booking.channel.toObject?.() || booking.channel : {}),
        ...extra,
        lastSyncedAt: new Date(),
    };
};

const pushBooking = async (bookingDoc) => {
    const config = beds24Config();
    if (!bookingDoc || bookingDoc.bookingType === 'plan') return { skipped: 'plan' };

    const mapping = await findMappingForListing(bookingDoc.advertisement, bookingDoc.room || null);
    if (!mappingEligible(mapping, config) || mapping.syncBookings === false) {
        return { skipped: 'unmapped' };
    }

    const payload = outboundBookingBody({
        booking: bookingDoc,
        mapping,
        guest: bookingDoc.guestDetails,
    });
    if (!payload) return { skipped: 'invalid-dates' };

    const dryRun = !(await canCallLive(config));
    if (dryRun) {
        await writeLog({
            direction: 'outbound',
            kind: 'booking',
            mapping: mapping._id,
            booking: bookingDoc._id,
            roomId: mapping.roomId,
            dryRun: true,
            success: true,
            message: isConfigured(config)
                ? 'Dry run: live writes are off until BEDS24_LIVE=true or this mapping is test-mode with credentials'
                : 'Dry run: Beds24 credentials are not configured yet',
            request: payload,
        });
        return { dryRun: true, payload };
    }

    const response = await postBookings([payload]);
    const item = Array.isArray(response) ? response[0] : response?.data?.[0] || response;
    const newId = item?.new?.id || item?.id || item?.new?.bookingId;
    if (newId) {
        markChannel(bookingDoc, {
            source: bookingDoc.channel?.source || 'kuba',
            bookingId: String(newId),
            propertyId: mapping.propertyId,
            roomId: mapping.roomId,
            lastDirection: 'outbound',
        });
        await bookingDoc.save();
    }
    mapping.lastSyncedAt = new Date();
    await mapping.save();
    await writeLog({
        direction: 'outbound',
        kind: 'booking',
        mapping: mapping._id,
        booking: bookingDoc._id,
        beds24BookingId: String(newId || bookingDoc.channel?.bookingId || ''),
        roomId: mapping.roomId,
        success: item?.success !== false,
        message: item?.success === false ? 'Beds24 rejected the booking write' : 'Booking pushed to Beds24',
        request: payload,
        response: item,
    });
    return { response: item };
};

const ingestBooking = async (body) => {
    const config = beds24Config();
    const payload = extractBookingPayload(body);
    const beds24Id = String(payload.id || payload.bookId || payload.bookingId || '');
    const roomId = Number(payload.roomId);
    const mapping = roomId ? await findMappingByRoomId(roomId) : null;

    if (!mappingEligible(mapping, config)) {
        await writeLog({
            direction: 'inbound',
            kind: 'booking',
            beds24BookingId: beds24Id,
            roomId: roomId || null,
            success: false,
            message: 'No active mapping for this Beds24 room',
            request: payload,
        });
        return { skipped: 'unmapped' };
    }

    const existing = beds24Id
        ? await Booking.findOne({ 'channel.bookingId': beds24Id })
        : null;
    if (existing?.channel?.source === 'kuba' && existing.channel.lastDirection === 'outbound') {
        await writeLog({
            direction: 'inbound',
            kind: 'booking',
            mapping: mapping._id,
            booking: existing._id,
            beds24BookingId: beds24Id,
            roomId,
            success: true,
            message: 'Ignored echo of a KUBA booking',
            request: payload,
        });
        return { skipped: 'echo' };
    }

    const window = stayWindowFromBeds24(payload);
    const status = kubaStatusFromBeds24(payload.status);
    const guest = guestFromBeds24(payload);
    const price = Number(payload.price) || 0;

    if (existing) {
        if (window) {
            existing.startDate = window.start;
            existing.endDate = window.end;
        }
        existing.status = status;
        if (price) existing.totalPrice = price;
        existing.guestDetails = { ...existing.guestDetails, ...guest };
        markChannel(existing, {
            source: 'beds24',
            bookingId: beds24Id,
            propertyId: mapping.propertyId,
            roomId: mapping.roomId,
            lastDirection: 'inbound',
        });
        await existing.save();
        await writeLog({
            direction: 'inbound',
            kind: 'booking',
            mapping: mapping._id,
            booking: existing._id,
            beds24BookingId: beds24Id,
            roomId,
            success: true,
            message: 'Updated KUBA booking from Beds24',
            request: payload,
        });
        return { booking: existing, action: 'updated' };
    }

    if (!window) {
        await writeLog({
            direction: 'inbound',
            kind: 'booking',
            mapping: mapping._id,
            beds24BookingId: beds24Id,
            roomId,
            success: false,
            message: 'Beds24 booking is missing arrival/departure',
            request: payload,
        });
        return { skipped: 'invalid-dates' };
    }

    const ad = await Advertisement.findById(mapping.advertisement);
    const room = mapping.room ? await Room.findById(mapping.room) : null;
    const user = await getChannelUser();
    const created = await Booking.create({
        reference: await nextReference(),
        bookingType: bookingTypeOf(ad),
        rentalType: 'per_night',
        pricingUnit: 'per_night',
        advertisement: mapping.advertisement,
        room: mapping.room,
        user: user._id,
        startDate: window.start,
        endDate: window.end,
        duration: Math.max(1, Math.round((window.end - window.start) / 86400000)),
        unitPrice: price,
        totalPrice: price,
        guestDetails: guest,
        status,
        paymentStatus: 'unpaid',
        paymentMethod: 'on_arrival',
        notes: 'Imported from Beds24',
        staySnapshot: staySnapshotFor({
            ad: ad || { title: mapping.unitCode },
            room,
            quote: {},
            cancellationPolicy: await snapshotCancellationPolicy(),
        }),
        channel: {
            source: 'beds24',
            bookingId: beds24Id,
            propertyId: mapping.propertyId,
            roomId: mapping.roomId,
            lastDirection: 'inbound',
            lastSyncedAt: new Date(),
        },
    });

    mapping.lastSyncedAt = new Date();
    await mapping.save();
    await writeLog({
        direction: 'inbound',
        kind: 'booking',
        mapping: mapping._id,
        booking: created._id,
        beds24BookingId: beds24Id,
        roomId,
        success: true,
        message: 'Created KUBA booking from Beds24',
        request: payload,
    });
    return { booking: created, action: 'created' };
};

const schedule = (work) => {
    Promise.resolve()
        .then(work)
        .catch((error) => console.error('Beds24 sync failed:', error.message || error));
};

const afterKubaBookingSaved = (booking) => schedule(() => pushBooking(booking));

module.exports = {
    pushBooking,
    ingestBooking,
    afterKubaBookingSaved,
};
