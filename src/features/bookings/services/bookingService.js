const crypto = require('crypto');
const mongoose = require('mongoose');
const Booking = require('../models/bookingModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Room = require('../../rooms/models/roomModel');
const APIError = require('../../../utils/apiError');
const { getImageUrl } = require('../../../utils/imageUrl');
const { buildRoomDetails, buildRoomDetailsHtml } = require('../../rooms/roomDetails');
const {
    presentSpaces,
    presentAmenityDetails,
    guestAccessFromStay,
} = require('../../listings/listingSpaces');
const {
    readGuests,
    parseAddOnIds,
    parseTickets,
    assertCapacity,
    buildQuote,
    buildTicketQuote,
    presentConfirmation,
} = require('../quote');
const { isTicketListing } = require('../../advertisements/ticketOptions');
const { presentReceiptLine } = require('../../../../utils/localize');
const {
    loadCancellationPolicy,
    snapshotCancellationPolicy,
    freeCancellationDaysFromRules,
} = require('../../policies/policyService');
const { DATE_ONLY, cairoDay, zonedDate, dayBounds } = require('../cairoTime');
const {
    findOverlappingClosure,
    listUpcomingBlocks,
    formatBlock,
    resolveCalendarWindow,
    buildCalendar,
} = require('../blockedPeriods');
const { listingTypeKey, bookingTypeOf, isAccommodation, isInsideWindow } = require('../listingType');

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

// Bookings in these statuses block their time slot
const ACTIVE_STATUSES = ['pending', 'confirmed'];

const RENTAL_TYPE_BY_UNIT = {
    per_hour: 'hourly',
    per_day: 'daily',
    per_night: 'per_night',
    per_trip: 'per_trip',
    per_ticket: 'per_ticket',
    fixed: 'fixed',
};

const PLAN_MAX = 6;

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const money = (value) => Math.round((Number(value) || 0) * 100) / 100;

const text = (value) => (value === undefined || value === null ? '' : String(value).trim());

const isDateOnly = (value) => DATE_ONLY.test(text(value));

const assertFutureRange = (start, end) => {
    if (!(start instanceof Date) || !(end instanceof Date) || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
        throw new APIError('validation.invalidDateRange', 400);
    }
    if (start < new Date()) {
        throw new APIError('validation.startDateInPast', 400);
    }
    return { start, end };
};

/**
 * Hourly rentals (golf car, yacht per hour) are one day.
 * Tomorrow 17:00–19:00 is date + startTime + endTime, and that day is both the start and the end.
 */
const parseHourlySameDay = ({ day, startTime, endTime, durationRaw, hasDuration }) => {
    if (!startTime || (!endTime && !hasDuration)) {
        throw new APIError('validation.hourlyTimesRequired', 400);
    }

    const start = zonedDate(day, startTime);
    if (!start) throw new APIError('validation.hourlyTimesRequired', 400);

    let end = null;
    if (endTime) {
        end = zonedDate(day, endTime);
        if (!end) throw new APIError('validation.hourlyTimesRequired', 400);
        if (end <= start) throw new APIError('validation.sameDayEndAfterStart', 400);
    } else {
        const hours = Number(durationRaw);
        if (!Number.isFinite(hours) || hours <= 0) throw new APIError('validation.invalidDuration', 400);
        end = new Date(start.getTime() + (hours * HOUR_MS));
        if (cairoDay(start) !== cairoDay(end)) throw new APIError('validation.hourlySameDay', 400);
    }

    return assertFutureRange(start, end);
};

const parseTicketDay = (input = {}) => {
    const day = text(input.date || input.bookingDate)
        || (isDateOnly(text(input.startDate)) ? text(input.startDate) : '')
        || (isDateOnly(text(input.visitDate)) ? text(input.visitDate) : '');
    if (!day) throw new APIError('validation.ticketDateRequired', 400);

    const bounds = dayBounds(day);
    if (!bounds.start || !bounds.end) throw new APIError('validation.invalidDateRange', 400);
    if (bounds.end <= new Date()) throw new APIError('validation.startDateInPast', 400);
    return { start: bounds.start, end: bounds.end };
};

const parseDates = (input = {}, pricingUnit) => {
    if (pricingUnit === 'per_ticket') return parseTicketDay(input);

    const hourly = pricingUnit === 'per_hour';
    const startTime = text(input.startTime);
    const endTime = text(input.endTime);
    const day = text(input.date || input.bookingDate);
    const durationRaw = input.durationHours ?? input.hours;
    const hasDuration = text(durationRaw) !== '';
    const startDate = text(input.startDate);
    const endDate = text(input.endDate);
    const timedRange = startDate && !isDateOnly(startDate) && endDate && !isDateOnly(endDate);
    const sameCalendarDay = isDateOnly(startDate) && isDateOnly(endDate) && startDate === endDate;
    const wantsSameDayHours = hourly && !timedRange && (day || startTime || endTime || hasDuration || sameCalendarDay);

    if (wantsSameDayHours) {
        return parseHourlySameDay({
            day: day || startDate || endDate,
            startTime,
            endTime,
            durationRaw,
            hasDuration,
        });
    }

    if (!startDate || !endDate) {
        throw new APIError('validation.datesRequired', 400);
    }

    return assertFutureRange(new Date(startDate), new Date(endDate));
};

/**
 * Resolves what is being booked: an advertisement, or a room inside a hotel.
 * Sending only `room` is enough; its hotel becomes the advertisement.
 */
const findBookable = async ({ advertisement, room } = {}) => {
    let adId = advertisement;
    let roomDoc = null;

    if (room) {
        if (!isValidId(room)) throw new APIError('errors.invalidRoomId', 400);

        roomDoc = await Room.findById(room);
        if (!roomDoc) throw new APIError('errors.roomNotFound', 404);
        if (!roomDoc.active) throw new APIError('errors.roomInactive', 400);
        if (adId && String(adId) !== String(roomDoc.hotel)) {
            throw new APIError('errors.roomDoesNotBelongToHotel', 400);
        }

        adId = roomDoc.hotel;
    }

    if (!adId || !isValidId(adId)) throw new APIError('errors.invalidAdvertisementId', 400);

    const ad = await Advertisement.findById(adId);
    if (!ad) throw new APIError('errors.advertisementNotFound', 404);
    if (!ad.active) throw new APIError('errors.advertisementInactive', 400);

    if (!roomDoc && await Room.exists({ hotel: ad._id, active: true })) {
        throw new APIError('validation.roomRequired', 400);
    }

    return { ad, room: roomDoc };
};

const getBookingType = (ad) => bookingTypeOf(ad);

const singleListingOnly = { items: { $in: [null, []] } };

const slotFilter = ({ ad, room, start, end }) => {
    const window = {
        startDate: { $lt: end },
        endDate: { $gt: start },
    };
    const status = { status: { $in: ACTIVE_STATUSES } };

    if (room) {
        return {
            ...status,
            $or: [
                { room: room._id, ...window, ...singleListingOnly },
                {
                    items: {
                        $elemMatch: {
                            room: room._id,
                            ...window,
                        },
                    },
                },
            ],
        };
    }

    return {
        ...status,
        $or: [
            { advertisement: ad._id, ...window, ...singleListingOnly },
            {
                items: {
                    $elemMatch: {
                        advertisement: ad._id,
                        room: null,
                        ...window,
                    },
                },
            },
        ],
    };
};

/**
 * One pricing rule for everything: duration is counted in the listing's own
 * pricing unit (hours, days or nights), then multiplied by the unit price.
 */
const chargedRate = (source, pricingUnit) => {
    const pricing = source.pricing || {};
    const finalPrice = Number(pricing.finalPrice || source.price || 0);
    if (pricingUnit === 'per_hour') return Number(pricing.pricePerHour || finalPrice);
    if (pricingUnit === 'per_day') return Number(pricing.pricePerDay || finalPrice);
    return finalPrice;
};

const calculatePrice = async ({ ad, room, start, end, addOnIds = [], tickets = [], guests = { adults: 1, children: 0, rooms: 1 }, freeCancellationDays }) => {
    if (!room && isTicketListing(ad)) {
        let daysBefore = freeCancellationDays;
        if (daysBefore === undefined) {
            const policy = await loadCancellationPolicy();
            daysBefore = freeCancellationDaysFromRules(policy.rules);
        }
        const quote = buildTicketQuote({
            ad,
            tickets,
            currency: ad.pricing?.currency || 'USD',
            addOnIds,
            guests,
            start,
            freeCancellationDays: daysBefore,
        });
        return {
            bookingType: getBookingType(ad),
            rentalType: 'per_ticket',
            pricingUnit: 'per_ticket',
            duration: quote.duration,
            minDuration: 1,
            unitPrice: quote.unitPrice,
            totalPrice: quote.total,
            currency: quote.currency,
            quote,
        };
    }

    const source = room || ad;
    const pricingUnit = source.pricing?.pricingUnit || 'per_night';
    const unitPrice = chargedRate(source, pricingUnit);
    const basePrice = Number(source.pricing?.basePrice || unitPrice);
    const discounted = source.pricing?.discountType === 'percentage' || source.pricing?.discountType === 'fixed';
    const listUnit = discounted && basePrice > unitPrice ? basePrice : unitPrice;

    const diffMs = end.getTime() - start.getTime();
    let duration = 1;
    if (pricingUnit === 'per_hour') duration = Math.ceil(diffMs / HOUR_MS);
    if (pricingUnit === 'per_day' || pricingUnit === 'per_night') duration = Math.ceil(diffMs / DAY_MS);

    let daysBefore = freeCancellationDays;
    if (daysBefore === undefined) {
        const policy = await loadCancellationPolicy();
        daysBefore = freeCancellationDaysFromRules(policy.rules);
    }

    const quote = buildQuote({
        ad,
        room,
        duration,
        pricingUnit,
        chargedUnit: unitPrice,
        listUnit,
        currency: source.pricing?.currency || 'USD',
        addOnIds,
        guests,
        start,
        end,
        freeCancellationDays: daysBefore,
    });

    return {
        bookingType: getBookingType(ad),
        rentalType: RENTAL_TYPE_BY_UNIT[pricingUnit] || 'per_night',
        pricingUnit,
        duration,
        minDuration: room ? 1 : Number(ad.pricing?.minDuration) || 1,
        unitPrice: quote.unitPrice,
        totalPrice: quote.total,
        currency: quote.currency,
        quote,
    };
};

const isSlotTaken = async ({ ad, room, start, end }) => Boolean(
    await Booking.exists(slotFilter({ ad, room, start, end }))
);

const tripWindow = (input) => parseDates(input, 'per_night');

const isBookableDuring = async (ad, start, end) => {
    if (!ad || ad.isHotel) return true;
    const closure = await findOverlappingClosure({ ad, room: null, start, end });
    if (closure) return false;
    if (isTicketListing(ad)) return true;
    return !(await isSlotTaken({ ad, room: null, start, end }));
};

const hasOwnSchedule = (item) => Boolean(
    text(item?.date)
    || text(item?.bookingDate)
    || text(item?.startTime)
    || (text(item?.startDate) && text(item?.endDate))
);

const planItemInput = (item, trip, guestDetails) => {
    const next = {
        ...item,
        guestDetails,
        adults: guestDetails?.adults,
        children: guestDetails?.children,
    };
    if (!text(item.startDate) && !text(item.date) && !text(item.bookingDate)) {
        next.startDate = trip.start.toISOString();
        next.endDate = trip.end.toISOString();
        delete next.date;
        delete next.startTime;
        delete next.endTime;
    }
    return next;
};

const preparePlan = async (input) => {
    const itemsInput = Array.isArray(input.items) ? input.items : null;
    if (!itemsInput || itemsInput.length < 2) {
        throw new APIError('validation.planItemsRequired', 400);
    }
    if (itemsInput.length > PLAN_MAX) {
        throw new APIError('validation.planItemsLimit', 400);
    }

    const trip = tripWindow(input);
    const guestDetails = input.guestDetails;
    const seenAds = new Set();
    const seenTypes = new Set();
    const prepared = [];
    let accommodations = 0;

    for (let i = 0; i < itemsInput.length; i += 1) {
        const item = itemsInput[i];
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
            throw new APIError('validation.planItemsRequired', 400);
        }

        const ownSchedule = hasOwnSchedule(item);
        const result = await prepareBooking(planItemInput(item, trip, guestDetails));
        const stayItem = isAccommodation(result.ad);
        if (stayItem) accommodations += 1;
        if (accommodations > 1) throw new APIError('validation.planOneAccommodation', 400);
        if (!stayItem && !ownSchedule) throw new APIError('validation.planItemScheduleRequired', 400);
        if (!stayItem && result.price.pricingUnit === 'per_hour' && !text(item.startTime)) {
            throw new APIError('validation.planItemScheduleRequired', 400);
        }
        if (!isInsideWindow(result.start, result.end, trip.start, trip.end)) {
            throw new APIError('validation.planItemOutsideTrip', 400);
        }

        const adId = String(result.ad._id);
        if (seenAds.has(adId)) throw new APIError('validation.duplicatePlanItem', 400);
        const typeKey = listingTypeKey(result.ad);
        if (seenTypes.has(typeKey)) throw new APIError('validation.sameBookingType', 400);
        seenAds.add(adId);
        seenTypes.add(typeKey);
        prepared.push({ ...result, typeKey, stayItem });
    }

    const stay = prepared.find((item) => item.stayItem);
    if (stay) {
        prepared.forEach((item) => {
            if (item.stayItem) return;
            if (!isInsideWindow(item.start, item.end, stay.start, stay.end)) {
                throw new APIError('validation.planItemOutsideTrip', 400);
            }
        });
    }

    const currency = prepared.find((item) => item.price.currency)?.price.currency || 'USD';
    const totalPrice = money(prepared.reduce((sum, item) => sum + Number(item.price.totalPrice || 0), 0));
    const unavailable = prepared.find((item) => !item.available);

    return {
        trip,
        prepared,
        currency,
        totalPrice,
        available: !unavailable,
        unavailableReason: unavailable ? unavailable.unavailableReason : null,
    };
};

const planQuote = (plan) => {
    const lines = [];
    plan.prepared.forEach((item) => {
        const title = item.ad.title || '';
        const titleAr = item.ad.titleAr || title;
        (item.price.quote?.lines || []).forEach((line) => {
            lines.push({
                ...line,
                itemTitle: title,
                itemTitleAr: titleAr,
            });
        });
    });

    const tripDays = Math.max(1, Math.ceil((plan.trip.end.getTime() - plan.trip.start.getTime()) / DAY_MS));
    return {
        total: plan.totalPrice,
        currency: plan.currency,
        duration: tripDays,
        pricingUnit: 'fixed',
        plan: true,
        lines,
    };
};

const planStaySnapshot = async (plan) => {
    const titles = plan.prepared.map((item) => item.ad.title || '').filter(Boolean);
    const titlesAr = plan.prepared.map((item) => item.ad.titleAr || item.ad.title || '').filter(Boolean);
    const first = plan.prepared[0];
    return {
        propertyTitle: titles.join(' + '),
        propertyTitleAr: titlesAr.join(' + '),
        title: titles.join(' + '),
        titleAr: titlesAr.join(' + '),
        image: first?.ad.image || '',
        bedType: '',
        bedTypeAr: '',
        bedCount: null,
        area: null,
        amenities: [],
        amenitiesAr: [],
        breakfastIncluded: false,
        checkInTime: '',
        checkOutTime: '',
        cancellationPolicy: await snapshotCancellationPolicy(),
    };
};

const planItemsForSave = async (plan) => {
    const cancellationPolicy = await snapshotCancellationPolicy();
    return plan.prepared.map((item) => ({
        advertisement: item.ad._id,
        room: item.room ? item.room._id : null,
        bookingType: item.price.bookingType,
        typeKey: item.typeKey,
        rentalType: item.price.rentalType,
        pricingUnit: item.price.pricingUnit,
        startDate: item.start,
        endDate: item.end,
        duration: item.price.duration,
        unitPrice: item.price.unitPrice,
        totalPrice: item.price.totalPrice,
        priceBreakdown: item.price.quote,
        staySnapshot: staySnapshotFor({ ad: item.ad, room: item.room, quote: item.price.quote, cancellationPolicy }),
        addOns: (item.price.quote.selectedAddOns || []).map((addOn) => ({
            addOn: addOn.id,
            title: addOn.title,
            titleAr: addOn.titleAr || '',
            description: addOn.description,
            descriptionAr: addOn.descriptionAr || '',
            price: addOn.price,
            category: addOn.category,
        })),
    }));
};

/**
 * Runs every check a booking needs and returns the computed price.
 * Used by both the "check" endpoint and the "create" endpoint so they always agree.
 */
const prepareBooking = async (input) => {
    const { ad, room } = await findBookable(input);
    const ticketListing = !room && isTicketListing(ad);
    const pricingUnit = ticketListing ? 'per_ticket' : ((room || ad).pricing?.pricingUnit || 'per_night');
    const { start, end } = parseDates(input, pricingUnit);
    const guests = readGuests(input);
    assertCapacity(room, guests);
    const price = await calculatePrice({
        ad,
        room,
        start,
        end,
        addOnIds: parseAddOnIds(input),
        tickets: ticketListing ? parseTickets(input) : [],
        guests,
    });

    if (price.duration < price.minDuration) {
        throw new APIError('validation.minDurationNotMet', 400, {
            minDuration: price.minDuration,
            unit: price.pricingUnit,
        });
    }

    const closure = await findOverlappingClosure({ ad, room, start, end });
    const taken = ticketListing ? false : await isSlotTaken({ ad, room, start, end });
    const available = !closure && !taken;

    return {
        ad,
        room,
        start,
        end,
        price,
        available,
        unavailableReason: available ? null : (closure ? 'closed' : 'booked'),
    };
};

/**
 * Booked ranges, provider closures, and a month calendar for the booking screen.
 * Pass ?month=YYYY-MM or ?from=&to= to move the calendar. Defaults to the current month.
 * ?room= limits both bookings and closures to that room, and still includes listing-wide closures.
 */
const rangesForListing = (docs, ad, roomId) => {
    const ranges = [];
    docs.forEach((doc) => {
        const items = Array.isArray(doc.items) ? doc.items : [];
        if (!items.length) {
            const sameAd = String(doc.advertisement) === String(ad._id);
            const sameRoom = roomId ? String(doc.room) === String(roomId) : !doc.room;
            if (sameAd && sameRoom) ranges.push({ startDate: doc.startDate, endDate: doc.endDate });
            return;
        }
        items.forEach((item) => {
            const sameAd = String(item.advertisement) === String(ad._id);
            const sameRoom = roomId ? String(item.room) === String(roomId) : !item.room;
            if (sameAd && sameRoom) ranges.push({ startDate: item.startDate, endDate: item.endDate });
        });
    });
    return ranges.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
};

const buildAvailability = async ({ ad, roomDoc, booking, roomId, hasRooms, query }) => {
    const scopeRoom = roomDoc ? roomDoc._id : null;
    const now = new Date();
    const bookings = await Booking.find({
        status: { $in: ACTIVE_STATUSES },
        $or: [
            {
                advertisement: ad._id,
                room: roomId || null,
                endDate: { $gt: now },
                ...singleListingOnly,
            },
            {
                items: {
                    $elemMatch: roomId
                        ? { room: roomId, endDate: { $gt: now } }
                        : { advertisement: ad._id, room: null, endDate: { $gt: now } },
                },
            },
        ],
    }).select('startDate endDate advertisement room items');
    const bookedRanges = rangesForListing(bookings, ad, roomId);

    const closed = await listUpcomingBlocks(ad._id, scopeRoom);
    const window = resolveCalendarWindow(query);
    const closedPeriods = closed.map(formatBlock);

    return {
        advertisementId: ad._id,
        hasRooms,
        roomId: scopeRoom,
        pricingUnit: booking.pricingUnit,
        booking,
        bookedDates: bookedRanges,
        closedPeriods,
        unavailable: [
            ...bookedRanges.map((item) => ({
                startDate: item.startDate,
                endDate: item.endDate,
                reason: 'booked',
            })),
            ...closedPeriods.map((item) => ({
                startDate: item.startsAt,
                endDate: item.endsAt,
                reason: 'closed',
                kind: item.kind,
                id: item.id,
            })),
        ],
        calendar: buildCalendar({
            fromDay: window.from,
            toDay: window.to,
            blocks: closed,
            bookings: bookedRanges,
            mode: booking.mode,
        }),
    };
};

const LISTING_FIELDS = 'title titleAr price pricing image images location locationAr address addressAr category region unitType owner isHotel type spaces amenityDetails';
const ROOM_FIELDS = 'title titleAr description descriptionAr roomNumber roomType price pricing capacity beds bathrooms area amenities amenitiesAr image images spaces amenityDetails';

const paintMedia = (ref, field, locale, exact) => {
    if (!ref || typeof ref !== 'object') return;
    if (ref.image) ref.image = getImageUrl(ref.image);
    if (Array.isArray(ref.images)) {
        ref.images = ref.images.map(getImageUrl).filter(Boolean);
    }
    if (field === 'room') {
        ref.details = buildRoomDetails(ref, locale, exact);
        ref.detailsHtml = buildRoomDetailsHtml(ref.details, locale);
        if (Array.isArray(ref.images)) ref.images = ref.images.slice(0, 6);
    }
    if (ref.spaces) ref.spaces = presentSpaces(ref.spaces, locale);
    if (ref.amenityDetails) {
        ref.amenityDetails = presentAmenityDetails(ref.amenityDetails, { secrets: false, locale });
    }
};

const populateBooking = (query) => query
    .populate('advertisement', LISTING_FIELDS)
    .populate('room', ROOM_FIELDS)
    .populate('items.advertisement', LISTING_FIELDS)
    .populate('items.room', ROOM_FIELDS)
    .populate('user', 'name email phone language');

const formatBooking = (doc, locale = 'en', exact = false) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    const stayReady = ['confirmed', 'completed'].includes(obj.status);
    const listingSource = obj.advertisement && typeof obj.advertisement === 'object'
        ? (typeof obj.advertisement.toObject === 'function' ? obj.advertisement.toObject() : { ...obj.advertisement })
        : null;
    const roomSource = obj.room && typeof obj.room === 'object'
        ? (typeof obj.room.toObject === 'function' ? obj.room.toObject() : { ...obj.room })
        : null;

    ['advertisement', 'room'].forEach((field) => paintMedia(obj[field], field, locale, exact));
    if (Array.isArray(obj.items)) {
        obj.items.forEach((item) => {
            paintMedia(item.advertisement, 'advertisement', locale, exact);
            paintMedia(item.room, 'room', locale, exact);
            if (item.staySnapshot?.image) item.staySnapshot.image = getImageUrl(item.staySnapshot.image) || '';
        });
    }

    if (obj.staySnapshot?.image) obj.staySnapshot.image = getImageUrl(obj.staySnapshot.image) || '';
    obj.confirmation = presentConfirmation(obj);
    if (stayReady) {
        obj.guestAccess = guestAccessFromStay(listingSource, roomSource, locale);
    }

    return obj;
};

const receiptImage = (value) => getImageUrl(value) || '';

const receiptLine = (line, locale) => presentReceiptLine(line, locale);

// Customer list is a receipt: reference, stay, guest, price lines and payment.
// Internal quote fields, the account user, and the raw listing documents stay out.
const formatBookingReceipt = (doc, locale = 'en') => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };

    if (obj.staySnapshot?.image) obj.staySnapshot.image = receiptImage(obj.staySnapshot.image);
    if (obj.advertisement && typeof obj.advertisement === 'object' && obj.advertisement.image) {
        obj.advertisement.image = receiptImage(obj.advertisement.image);
    }
    if (obj.room && typeof obj.room === 'object' && obj.room.image) {
        obj.room.image = receiptImage(obj.room.image);
    }

    const confirmation = presentConfirmation(obj);
    const ad = obj.advertisement && typeof obj.advertisement === 'object' ? obj.advertisement : {};
    const room = obj.room && typeof obj.room === 'object' ? obj.room : null;
    const guest = confirmation.guest || {};
    const stay = confirmation.stay || {};
    const payment = confirmation.payment || {};

    const receipt = {
        id: obj.id,
        reference: confirmation.reference || '',
        status: obj.status,
        bookingType: obj.bookingType,
        createdAt: obj.createdAt,
        image: stay.image || room?.image || ad.image || '',
        property: {
            title: locale === 'ar'
                ? (stay.propertyTitleAr || ad.titleAr || stay.propertyTitle || ad.title || '')
                : (stay.propertyTitle || ad.title || stay.propertyTitleAr || ad.titleAr || ''),
            location: locale === 'ar'
                ? (ad.locationAr || ad.addressAr || ad.location || ad.address || '')
                : (ad.location || ad.address || ad.locationAr || ad.addressAr || ''),
        },
        room: room ? {
            title: locale === 'ar'
                ? (room.titleAr || stay.titleAr || room.title || stay.title || '')
                : (room.title || stay.title || room.titleAr || stay.titleAr || ''),
            roomNumber: room.roomNumber || '',
        } : null,
        guest: {
            bookingFor: guest.bookingFor || 'me',
            name: guest.name || '',
            email: guest.email || '',
            phoneCountryCode: guest.phoneCountryCode || '',
            phone: guest.phone || '',
            adults: guest.adults ?? 1,
            children: guest.children ?? 0,
            arrivalFrom: guest.arrivalFrom || '',
            arrivalTo: guest.arrivalTo || '',
        },
        stay: {
            title: locale === 'ar' ? (stay.titleAr || stay.title || '') : (stay.title || stay.titleAr || ''),
            checkIn: stay.checkIn,
            checkOut: stay.checkOut,
            checkInTime: stay.checkInTime || '',
            checkOutTime: stay.checkOutTime || '',
            duration: stay.nights,
            pricingUnit: stay.pricingUnit,
            breakfastIncluded: Boolean(stay.breakfastIncluded),
        },
        payment: {
            status: payment.status,
            method: payment.method,
            methodLabel: payment.methodLabel || '',
            amount: payment.amount,
            currency: payment.currency || 'USD',
        },
        lines: (confirmation.price?.lines || []).map((line) => receiptLine(line, locale)).filter(Boolean),
        cancellation: confirmation.cancellation?.freeUntil
            ? { freeUntil: confirmation.cancellation.freeUntil }
            : null,
        cancellationPolicy: confirmation.cancellationPolicy || undefined,
    };

    if (Array.isArray(obj.items) && obj.items.length) {
        receipt.plan = true;
        receipt.items = obj.items.map((item) => {
            const ad = item.advertisement && typeof item.advertisement === 'object' ? item.advertisement : {};
            const room = item.room && typeof item.room === 'object' ? item.room : null;
            const snap = item.staySnapshot || {};
            return {
                id: item.id || item._id,
                bookingType: item.bookingType,
                advertisementId: ad.id || ad._id || item.advertisement,
                title: locale === 'ar'
                    ? (snap.titleAr || ad.titleAr || snap.title || ad.title || '')
                    : (snap.title || ad.title || snap.titleAr || ad.titleAr || ''),
                image: receiptImage(snap.image || room?.image || ad.image),
                startDate: item.startDate,
                endDate: item.endDate,
                totalPrice: item.totalPrice,
                currency: item.priceBreakdown?.currency || 'USD',
            };
        });
    }
    if (obj.notes) receipt.notes = obj.notes;
    if (obj.status === 'cancelled' && obj.cancellationReason) {
        receipt.cancellationReason = obj.cancellationReason;
    }

    return receipt;
};

const nextReference = async () => {
    for (let attempt = 0; attempt < 8; attempt += 1) {
        const reference = `AZR-${crypto.randomInt(100000, 1000000)}`;
        const taken = await Booking.exists({ reference });
        if (!taken) return reference;
    }
    throw new APIError('errors.somethingWentWrong', 500);
};

const staySnapshotFor = ({ ad, room, quote, cancellationPolicy }) => ({
    propertyTitle: ad.title || '',
    propertyTitleAr: ad.titleAr || '',
    title: room?.title || ad.title || '',
    titleAr: room?.titleAr || ad.titleAr || '',
    image: (room && (room.image || room.images?.[0])) || ad.image || '',
    bedType: room?.beds?.bedType || '',
    bedTypeAr: room?.beds?.bedTypeAr || '',
    bedCount: room?.beds?.count ?? null,
    area: room?.area ?? null,
    amenities: Array.isArray(room?.amenities) ? [...room.amenities] : [],
    amenitiesAr: Array.isArray(room?.amenitiesAr) ? [...room.amenitiesAr] : [],
    breakfastIncluded: Boolean(quote.breakfastIncluded),
    checkInTime: quote.schedule?.checkInTime || '',
    checkOutTime: quote.schedule?.checkOutTime || '',
    cancellationPolicy: cancellationPolicy || undefined,
});

module.exports = {
    ACTIVE_STATUSES,
    isValidId,
    prepareBooking,
    preparePlan,
    planQuote,
    planStaySnapshot,
    planItemsForSave,
    tripWindow,
    isBookableDuring,
    buildAvailability,
    populateBooking,
    formatBooking,
    formatBookingReceipt,
    priceStay: calculatePrice,
    nextReference,
    staySnapshotFor,
};
