const mongoose = require('mongoose');
const { bindArabicSource } = require('../../../../utils/translationService');

const countrySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'validation.nameRequired'],
            trim: true,
            minlength: [2, 'validation.nameTooShort'],
            maxlength: [100, 'validation.nameTooLong'],
            unique: true,
        },
        nameAr: {
            type: String,
            trim: true,
            default: '',
            maxlength: [100, 'validation.nameTooLong'],
        },
        code: {
            type: String,
            trim: true,
            uppercase: true,
            default: '',
            maxlength: [8, 'validation.nameTooLong'],
        },
        image: {
            type: String,
            trim: true,
            default: '',
        },
        active: {
            type: Boolean,
            default: true,
            index: true,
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

countrySchema.virtual('cities', {
    ref: 'City',
    localField: '_id',
    foreignField: 'country',
});

countrySchema.index(
    { code: 1 },
    {
        unique: true,
        partialFilterExpression: { code: { $type: 'string', $gt: '' } },
    }
);

bindArabicSource(countrySchema, ['name']);

module.exports = mongoose.model('Country', countrySchema);
