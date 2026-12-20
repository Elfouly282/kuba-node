const mongoose = require('mongoose');
const { bindArabicSource } = require('../../../../utils/translationService');

const onboardingScreenSchema = new mongoose.Schema(
    {
        titleEn: {
            type: String,
            required: [true, 'validation.titleRequired'],
            trim: true,
            maxlength: [120, 'validation.titleTooLong'],
        },
        titleAr: {
            type: String,
            required: [true, 'validation.titleRequired'],
            trim: true,
            maxlength: [120, 'validation.titleTooLong'],
        },
        descriptionEn: {
            type: String,
            trim: true,
            maxlength: [500, 'validation.descriptionTooLong'],
            default: '',
        },
        descriptionAr: {
            type: String,
            trim: true,
            maxlength: [500, 'validation.descriptionTooLong'],
            default: '',
        },
        image: {
            type: String,
            default: null,
        },
        video: {
            type: String,
            default: null,
        },
        mediaType: {
            type: String,
            enum: ['image', 'video'],
            default: 'image',
        },
        order: {
            type: Number,
            default: 0,
        },
        active: {
            type: Boolean,
            default: true,
            select: false,
        },
    },
    { timestamps: true }
);

onboardingScreenSchema.pre(/^find/, function (next) {
    if (!this.getOptions().includeInactive) {
        this.find({ active: { $ne: false } });
    }
    next();
});

bindArabicSource(onboardingScreenSchema, ['titleEn', 'descriptionEn']);

module.exports = mongoose.model('OnboardingScreen', onboardingScreenSchema);
