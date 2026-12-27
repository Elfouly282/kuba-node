const mongoose = require('mongoose');
const toKey = require('../../../utils/toKey');
const { bindArabicSource } = require('../../../../utils/translationService');

const unitTypeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'validation.nameRequired'],
            trim: true,
            minlength: [2, 'validation.nameTooShort'],
            maxlength: [100, 'validation.nameTooLong'],
        },
        nameAr: {
            type: String,
            trim: true,
            default: '',
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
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
        icon: {
            type: String,
            trim: true,
            default: '',
        },
        categories: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Category',
            },
        ],
        pricingUnits: {
            type: [String],
            enum: ['per_night', 'per_hour', 'per_day', 'per_trip', 'per_ticket', 'fixed'],
            default: ['per_night'],
        },
        defaultPricingUnit: {
            type: String,
            enum: ['per_night', 'per_hour', 'per_day', 'per_trip', 'per_ticket', 'fixed'],
            default: 'per_night',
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

bindArabicSource(unitTypeSchema, ['name', 'description']);

unitTypeSchema.pre('save', function (next) {
    if (!this.slug || this.isModified('name')) {
        this.slug = toKey(this.slug || this.name);
    }
    next();
});

module.exports = mongoose.model('UnitType', unitTypeSchema);
