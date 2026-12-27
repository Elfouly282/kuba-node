const mongoose = require('mongoose');

const AUDIENCES = ['adult', 'child', 'family', 'senior', 'vip', 'group'];

const ticketSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        titleAr: {
            type: String,
            trim: true,
            default: '',
        },
        description: {
            type: String,
            trim: true,
            default: '',
        },
        descriptionAr: {
            type: String,
            trim: true,
            default: '',
        },
        image: {
            type: String,
            trim: true,
            default: '',
        },
        audience: {
            type: String,
            enum: AUDIENCES,
            default: 'adult',
        },
        basePrice: {
            type: Number,
            required: true,
            min: 0,
        },
        discountType: {
            type: String,
            enum: ['none', 'percentage', 'fixed'],
            default: 'none',
        },
        discountValue: {
            type: Number,
            default: 0,
            min: 0,
        },
        finalPrice: {
            type: Number,
            default: 0,
            min: 0,
        },
        maxPerBooking: {
            type: Number,
            default: 10,
            min: 1,
        },
        minAge: {
            type: Number,
            default: null,
        },
        maxAge: {
            type: Number,
            default: null,
        },
        includes: {
            type: [String],
            default: [],
        },
        includesAr: {
            type: [String],
            default: [],
        },
        active: {
            type: Boolean,
            default: true,
        },
        order: {
            type: Number,
            default: 0,
        },
    },
    { _id: true }
);

const money = (value) => Math.round((Number(value) || 0) * 100) / 100;

const numOrUndefined = (value) => {
    if (value === undefined || value === null || value === '') return undefined;
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return undefined;
    return money(n);
};

const pricedTicket = (ticket) => {
    const base = money(ticket.basePrice);
    const discountType = ['percentage', 'fixed'].includes(ticket.discountType) ? ticket.discountType : 'none';
    const discountVal = money(ticket.discountValue);
    let final = base;
    if (discountType === 'percentage') {
        final = Math.max(0, base - (base * Math.min(100, discountVal)) / 100);
    } else if (discountType === 'fixed') {
        final = Math.max(0, base - discountVal);
    }
    return {
        ...ticket,
        basePrice: base,
        discountType,
        discountValue: discountVal,
        finalPrice: money(final),
    };
};

const stringList = (value) => {
    if (Array.isArray(value)) return value.map((item) => String(item || '').trim()).filter(Boolean);
    if (typeof value === 'string' && value.trim()) {
        return value.split(',').map((item) => item.trim()).filter(Boolean);
    }
    return [];
};

const normalizeTickets = (input) => {
    if (input === undefined || input === null || input === '') return undefined;

    let source = input;
    if (typeof input === 'string') {
        try {
            source = JSON.parse(input);
        } catch (_) {
            return undefined;
        }
    }
    if (!Array.isArray(source)) return undefined;

    return source.map((item, index) => {
        const title = String(item?.title || '').trim();
        const titleAr = String(item?.titleAr || '').trim();
        const basePrice = numOrUndefined(item?.basePrice ?? item?.price);
        if ((!title && !titleAr) || basePrice === undefined) return null;

        const ticket = pricedTicket({
            title: title || titleAr,
            titleAr,
            description: String(item.description || '').trim(),
            descriptionAr: String(item.descriptionAr || '').trim(),
            image: String(item.image || '').trim(),
            audience: AUDIENCES.includes(item.audience) ? item.audience : 'adult',
            basePrice,
            discountType: item.discountType,
            discountValue: item.discountValue,
            maxPerBooking: Math.max(1, Math.round(Number(item.maxPerBooking) || 10)),
            minAge: item.minAge === undefined || item.minAge === null || item.minAge === '' ? null : Number(item.minAge),
            maxAge: item.maxAge === undefined || item.maxAge === null || item.maxAge === '' ? null : Number(item.maxAge),
            includes: stringList(item.includes),
            includesAr: stringList(item.includesAr),
            active: item.active !== false && item.active !== 'false',
            order: Number.isFinite(Number(item.order)) ? Number(item.order) : index + 1,
        });

        const id = item._id || item.id;
        if (id && mongoose.Types.ObjectId.isValid(id)) ticket._id = id;
        return ticket;
    }).filter(Boolean);
};

const activeTickets = (tickets) => (Array.isArray(tickets) ? tickets : [])
    .filter((item) => item && item.active !== false)
    .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));

const cheapestTicketPrice = (tickets) => {
    const prices = activeTickets(tickets)
        .map((item) => money(item.finalPrice ?? item.basePrice))
        .filter((price) => price > 0);
    if (!prices.length) return 0;
    return Math.min(...prices);
};

const isTicketListing = (source) => {
    if (!source) return false;
    if (source.pricing?.pricingUnit === 'per_ticket') return true;
    return activeTickets(source.tickets).length > 0;
};

const presentTickets = (tickets, getImageUrl) => activeTickets(tickets).map((item) => {
    const ticket = typeof item.toObject === 'function' ? item.toObject() : { ...item };
    return {
        id: String(ticket._id || ticket.id || ''),
        title: ticket.title || '',
        titleAr: ticket.titleAr || '',
        description: ticket.description || '',
        descriptionAr: ticket.descriptionAr || '',
        image: ticket.image ? (getImageUrl ? (getImageUrl(ticket.image) || ticket.image) : ticket.image) : '',
        audience: ticket.audience || 'adult',
        basePrice: money(ticket.basePrice),
        discountType: ticket.discountType || 'none',
        discountValue: money(ticket.discountValue),
        finalPrice: money(ticket.finalPrice ?? ticket.basePrice),
        maxPerBooking: Number(ticket.maxPerBooking) || 10,
        minAge: ticket.minAge ?? null,
        maxAge: ticket.maxAge ?? null,
        includes: Array.isArray(ticket.includes) ? ticket.includes : [],
        includesAr: Array.isArray(ticket.includesAr) ? ticket.includesAr : [],
        active: ticket.active !== false,
        order: Number(ticket.order) || 0,
    };
});

module.exports = {
    AUDIENCES,
    ticketSchema,
    normalizeTickets,
    activeTickets,
    cheapestTicketPrice,
    isTicketListing,
    presentTickets,
    pricedTicket,
};
