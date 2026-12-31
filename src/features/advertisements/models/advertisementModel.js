const mongoose = require('mongoose');
const { staySchema } = require('../stayOptions');
const { ticketSchema, activeTickets, pricedTicket } = require('../ticketOptions');
const { listingPoliciesSchema } = require('../listingPolicies');
const { listingSpaceSchema, amenityDetailsSchema } = require('../../listings/listingSpaces');
const { fillPairs, queueTranslations } = require('../../../../utils/translationService');
const { GALLERY_MAX } = require('../galleryLimit');

const advertisementSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'validation.titleRequired'],
            trim: true,
            maxlength: [200, 'validation.titleTooLong'],
        },
        titleAr: {
            type: String,
            trim: true,
            default: '',
            maxlength: [200, 'validation.titleTooLong'],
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
        type: {
            type: String,
            default: 'apartment',
        },
        isHotel: {
            type: Boolean,
            default: false,
            index: true,
        },
        hotel: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Advertisement',
            default: null,
            index: true,
        },
        unitType: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UnitType',
            default: null,
            index: true,
        },
        price: {
            type: Number,
            default: 0,
        },
        pricing: {
            basePrice: {
                type: Number,
                default: 0,
                min: [0, 'validation.invalidPrice'],
            },
            discountType: {
                type: String,
                enum: ['none', 'percentage', 'fixed'],
                default: 'none',
            },
            discountValue: {
                type: Number,
                default: 0,
                min: [0, 'validation.invalidDiscount'],
            },
            finalPrice: {
                type: Number,
                default: 0,
                min: [0, 'validation.invalidPrice'],
            },
            currency: {
                type: String,
                default: 'USD',
                trim: true,
            },
            pricingUnit: {
                type: String,
                enum: ['per_night', 'per_hour', 'per_day', 'per_trip', 'per_ticket', 'fixed'],
                default: 'per_night',
            },
            offerStartDate: {
                type: Date,
                default: null,
            },
            offerEndDate: {
                type: Date,
                default: null,
            },
            minDuration: {
                type: Number,
                default: 1,
                min: [1, 'validation.minDuration'],
            },
            fullDayPrice: {
                type: Number,
                default: null,
                min: [0, 'validation.invalidPrice'],
            },
            pricePerHour: {
                type: Number,
                default: null,
                min: [0, 'validation.invalidPrice'],
            },
            pricePerDay: {
                type: Number,
                default: null,
                min: [0, 'validation.invalidPrice'],
            },
        },
        stay: {
            type: staySchema,
            default: undefined,
        },
        tickets: {
            type: [ticketSchema],
            default: [],
        },
        policies: {
            type: listingPoliciesSchema,
            default: undefined,
        },
        location: {
            type: String,
            trim: true,
            default: '',
        },
        locationAr: {
            type: String,
            trim: true,
            default: '',
        },
        address: {
            type: String,
            trim: true,
            default: '',
        },
        addressAr: {
            type: String,
            trim: true,
            default: '',
        },
        latitude: {
            type: Number,
            default: null,
        },
        longitude: {
            type: Number,
            default: null,
        },
        mapUrl: {
            type: String,
            trim: true,
            default: '',
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            default: null,
            index: true,
        },
        city: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'City',
            default: null,
            index: true,
        },
        region: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Region',
            default: null,
            index: true,
        },
        image: {
            type: String,
            default: '',
        },
        images: {
            type: [String],
            default: [],
            validate: {
                validator(value) {
                    return !value || value.length <= GALLERY_MAX;
                },
                message: 'validation.advertisementGalleryLimit',
            },
        },
        attributes: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },
        spaces: {
            type: [listingSpaceSchema],
            default: [],
        },
        amenityDetails: {
            type: amenityDetailsSchema,
            default: undefined,
        },
        status: {
            type: String,
            enum: ['draft', 'pending', 'published', 'archived'],
            default: 'published',
            index: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
            index: true,
        },
        active: {
            type: Boolean,
            default: true,
            index: true,
        },
        isFlashSale: {
            type: Boolean,
            default: false,
            index: true,
        },
        flashSaleCity: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'City',
            default: null,
            index: true,
        },
        flashSaleRegion: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Region',
            default: null,
            index: true,
        },
        ratingAverage: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        ratingCount: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (_doc, ret) => {
                ret.id = ret._id;
                delete ret.__v;
                return ret;
            },
        },
        toObject: {
            virtuals: true,
            transform: (_doc, ret) => {
                ret.id = ret._id;
                delete ret.__v;
                return ret;
            },
        },
    }
);

advertisementSchema.pre('validate', function (next) {
    if (!this.pricing) {
        this.pricing = {};
    }

    if (this.pricing.basePrice === undefined || this.pricing.basePrice === null || this.pricing.basePrice === 0) {
        if (this.price && this.price > 0) {
            this.pricing.basePrice = Number(this.price);
        }
    }

    const base = Number(this.pricing.basePrice) || 0;
    const discountType = this.pricing.discountType || 'none';
    const discountVal = Number(this.pricing.discountValue) || 0;

    let final = base;

    if (discountType === 'percentage') {
        const validPct = Math.max(0, Math.min(100, discountVal));
        final = Math.max(0, base - (base * validPct) / 100);
    } else if (discountType === 'fixed') {
        final = Math.max(0, base - Math.max(0, discountVal));
    }

    this.pricing.finalPrice = Math.round(final * 100) / 100;
    this.price = this.pricing.finalPrice;

    if (this.type === 'hotel' || this.type === 'resort') {
        this.isHotel = true;
    }

    if (this.pricing.pricingUnit === 'per_hour' && (this.pricing.pricePerHour === undefined || this.pricing.pricePerHour === null)) {
        this.pricing.pricePerHour = this.pricing.finalPrice;
    }

    if (this.pricing.pricingUnit === 'per_day' && (this.pricing.pricePerDay === undefined || this.pricing.pricePerDay === null)) {
        this.pricing.pricePerDay = this.pricing.finalPrice;
    }

    if (this.pricing.fullDayPrice !== undefined && this.pricing.fullDayPrice !== null && (this.pricing.pricePerDay === undefined || this.pricing.pricePerDay === null)) {
        this.pricing.pricePerDay = this.pricing.fullDayPrice;
    }

    if (Array.isArray(this.tickets) && this.tickets.length) {
        this.tickets = this.tickets.map((ticket) => pricedTicket(
            typeof ticket.toObject === 'function' ? ticket.toObject() : ticket
        ));
        const cheapest = activeTickets(this.tickets)
            .slice()
            .sort((a, b) => (Number(a.finalPrice) || 0) - (Number(b.finalPrice) || 0))[0];
        if (cheapest && Number(cheapest.finalPrice) > 0) {
            this.pricing.pricingUnit = 'per_ticket';
            this.pricing.basePrice = cheapest.basePrice;
            this.pricing.finalPrice = cheapest.finalPrice;
            this.pricing.discountType = cheapest.discountType || 'none';
            this.pricing.discountValue = cheapest.discountValue || 0;
            this.price = cheapest.finalPrice;
        }
    }

    const imageKey = (value) => {
        if (!value || typeof value !== 'string') return '';
        const trimmed = value.trim();
        const match = trimmed.match(/\/uploads\/(.+)$/);
        return match ? match[1] : trimmed;
    };

    const main = imageKey(this.image);
    const raw = Array.isArray(this.images) ? this.images : [];
    const gallery = [];
    raw.forEach((item) => {
        const path = imageKey(item);
        if (!path || path === main || gallery.includes(path)) return;
        gallery.push(path);
    });

    if (!main && raw.length > 0) {
        const first = imageKey(raw.find(Boolean));
        this.image = first;
        this.images = gallery.filter((item) => item !== first).slice(0, GALLERY_MAX);
    } else {
        this.image = main;
        this.images = gallery.slice(0, GALLERY_MAX);
    }

    next();
});

advertisementSchema.virtual('rooms', {
    ref: 'Room',
    localField: '_id',
    foreignField: 'hotel',
});

advertisementSchema.index({ category: 1, active: 1, 'pricing.finalPrice': 1 });
advertisementSchema.index({ isFlashSale: 1, active: 1, status: 1 });
advertisementSchema.index({ unitType: 1, active: 1, 'pricing.finalPrice': 1 });
advertisementSchema.index({ region: 1, active: 1 });
advertisementSchema.index({ city: 1, active: 1 });
advertisementSchema.index({ title: 'text', description: 'text', location: 'text', address: 'text' });

advertisementSchema.pre('save', async function translateAdvertisementCopy() {
    const sources = await fillPairs(this, ['title', 'description', 'location', 'address']);
    for (const space of this.spaces || []) {
        sources.push(...await fillPairs(space, ['title', 'description']));
    }
    if (this.spaces) this.markModified('spaces');
    if (this.amenityDetails?.parking) {
        sources.push(...await fillPairs(this.amenityDetails.parking, ['notes']));
        this.markModified('amenityDetails');
    }
    if (this.stay) {
        sources.push(...await fillPairs(this.stay, ['taxLabel']));
        for (const addon of this.stay.addOns || []) {
            sources.push(...await fillPairs(addon, ['title', 'description']));
        }
        this.markModified('stay');
    }
    if (this.tickets) {
        for (const ticket of this.tickets) {
            sources.push(...await fillPairs(ticket, ['title', 'description']));
        }
        this.markModified('tickets');
    }
    queueTranslations(sources);
});

module.exports = mongoose.model('Advertisement', advertisementSchema);
