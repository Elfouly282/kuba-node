const mongoose = require('mongoose');
const { bindArabicSource } = require('../../../../utils/translationService');

const categorySchema = new mongoose.Schema(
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
            required: [true, 'validation.imageRequired'],
            trim: true,
        },
        section: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Section',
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

bindArabicSource(categorySchema, ['name']);

module.exports = mongoose.model('Category', categorySchema);
