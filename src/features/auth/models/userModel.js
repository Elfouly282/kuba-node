const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            minlength: [2, 'validation.nameTooShort'],
            maxlength: [50, 'validation.nameTooLong'],
            default: null,
        },
        email: {
            type: String,
            required: [true, 'validation.emailRequired'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'validation.emailInvalid'],
        },
        contactEmail: {
            type: String,
            lowercase: true,
            trim: true,
            default: null,
        },
        phone: {
            type: String,
            trim: true,
            default: null,
        },
        password: {
            type: String,
            minlength: [8, 'validation.passwordTooShort'],
            select: false,
        },
        avatar: {
            type: String,
            default: null,
        },
        firebaseUid: {
            type: String,
            unique: true,
            sparse: true,
            index: true,
        },
        provider: {
            type: String,
            enum: ['local', 'google', 'apple'],
            default: 'local',
        },
        role: {
            type: String,
            enum: ['user', 'admin', 'owner', 'advertiser'],
            default: 'user',
        },
        language: {
            type: String,
            enum: ['ar', 'en'],
            default: 'ar',
        },
        country: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Country',
            default: null,
        },
        city: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'City',
            default: null,
        },
        region: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Region',
            default: null,
        },
        wishlist: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Advertisement',
            },
        ],
        isEmailVerified: { type: Boolean, default: false },
        emailVerificationToken: { type: String, select: false },
        emailVerificationExpires: { type: Date, select: false },
        passwordResetToken: { type: String, select: false },
        passwordResetExpires: { type: Date, select: false },
        passwordResetOtp: { type: String, select: false },
        passwordResetOtpExpires: { type: Date, select: false },
        active: { type: Boolean, default: true, select: false },
        fcmTokens: {
            type: [String],
            default: undefined,
            select: false,
        },
    },
    { timestamps: true }
);

userSchema.index({ fcmTokens: 1 });
userSchema.index({ contactEmail: 1 });

userSchema.pre('save', async function (next) {
    if (!this.isModified('password') || !this.password) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

userSchema.methods.comparePassword = function (candidate) {
    if (!this.password || !candidate) return false;
    return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', userSchema);
