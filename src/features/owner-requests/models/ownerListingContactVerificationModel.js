const mongoose = require('mongoose');

const ownerListingContactVerificationSchema = new mongoose.Schema(
    {
        contactEmail: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true,
            index: true,
        },
        otpHash: {
            type: String,
            select: false,
            default: null,
        },
        otpExpires: {
            type: Date,
            select: false,
            default: null,
        },
        verificationTokenHash: {
            type: String,
            select: false,
            default: null,
        },
        verificationExpires: {
            type: Date,
            select: false,
            default: null,
        },
    },
    { timestamps: true },
);

const OwnerListingContactVerification = mongoose.model(
    'OwnerListingContactVerification',
    ownerListingContactVerificationSchema,
);

module.exports = OwnerListingContactVerification;