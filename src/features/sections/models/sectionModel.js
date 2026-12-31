const mongoose = require('mongoose');
const { bindArabicSource } = require('../../../../utils/translationService');

const sectionSchema = new mongoose.Schema(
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
            maxlength: [100, 'validation.nameTooLong'],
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

sectionSchema.virtual('categories', {
    ref: 'Category',
    localField: '_id',
    foreignField: 'section',
});

bindArabicSource(sectionSchema, ['name']);

module.exports = mongoose.model('Section', sectionSchema);
