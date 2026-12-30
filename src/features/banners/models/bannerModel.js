const mongoose = require('mongoose');
const { LINK_TYPES } = require('../bannerLink');

const bannerSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: [true, 'validation.imageRequired'],
            trim: true,
        },
        linkType: {
            type: String,
            enum: {
                values: LINK_TYPES,
                message: 'validation.invalidBannerLinkType',
            },
            default: 'advertisement',
            trim: true,
            lowercase: true,
            index: true,
        },
        advertisementId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Advertisement',
            default: null,
        },
        targetPage: {
            type: String,
            default: null,
            trim: true,
            lowercase: true,
        },
        position: {
            type: String,
            enum: {
                values: ['top', 'center', 'bottom'],
                message: 'validation.invalidPosition',
            },
            default: 'top',
            trim: true,
            lowercase: true,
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
        active: {
            type: Boolean,
            default: true,
            index: true,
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

module.exports = mongoose.model('Banner', bannerSchema);
