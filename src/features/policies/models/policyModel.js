const mongoose = require('mongoose');
const { bindArabicSource } = require('../../../../utils/translationService');

const policySchema = new mongoose.Schema(
    {
        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        titleEn: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200,
        },
        titleAr: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200,
        },
        contentEn: {
            type: String,
            required: true,
            maxlength: 50000,
        },
        contentAr: {
            type: String,
            required: true,
            maxlength: 50000,
        },
        contactEmail: {
            type: String,
            trim: true,
            default: 'KUBA.tours@gmail.com',
            maxlength: 200,
        },
        rules: {
            type: [
                {
                    daysBefore: { type: Number, required: true, min: 0 },
                    deductPercent: { type: Number, required: true, min: 0, max: 100 },
                },
            ],
            default: undefined,
        },
        notesEn: {
            type: String,
            trim: true,
            default: '',
            maxlength: 5000,
        },
        notesAr: {
            type: String,
            trim: true,
            default: '',
            maxlength: 5000,
        },
        terms: {
            type: mongoose.Schema.Types.Mixed,
            default: undefined,
        },
    },
    { timestamps: true }
);

bindArabicSource(policySchema, ['titleEn', 'contentEn']);

module.exports = mongoose.model('Policy', policySchema);
