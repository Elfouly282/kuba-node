const mongoose = require('mongoose');

const ownerRegistrationRequestSchema = new mongoose.Schema(
    {
        ownerName: {
            type: String,
            trim: true,
            required: true,
            minlength: 2,
        },
        contactEmail: {
            type: String,
            lowercase: true,
            trim: true,
            default: null,
            index: true,
        },
        contactEmailVerified: {
            type: Boolean,
            default: true,
        },
        ownerEmail: {
            type: String,
            required: [true, 'validation.emailRequired'],
            lowercase: true,
            trim: true,
            index: true,
        },
        ownerPhone: {
            type: String,
            trim: true,
            default: null,
        },
        /** Dashboard password from application — cleared after approve/reject. Never exposed in API. */
        ownerPasswordPending: {
            type: String,
            select: false,
        },
        ownerUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
        },
        requestKind: {
            type: String,
            enum: ['new_owner', 'additional_listing'],
            default: 'new_owner',
            index: true,
        },
        advertisement: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Advertisement',
            required: true,
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending',
            index: true,
        },
        rejectionReason: {
            type: String,
            trim: true,
            default: '',
        },
        reviewedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
        },
        reviewedAt: {
            type: Date,
            default: null,
        },
        notes: {
            type: String,
            trim: true,
            default: '',
        },
    },
    { timestamps: true },
);

ownerRegistrationRequestSchema.index({ ownerEmail: 1, status: 1 });
ownerRegistrationRequestSchema.index({ contactEmail: 1, status: 1 });
ownerRegistrationRequestSchema.index({ createdAt: -1 });

ownerRegistrationRequestSchema.set('toJSON', {
    virtuals: true,
    transform(_doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.ownerPasswordPending;
        return ret;
    },
});

const OwnerRegistrationRequest = mongoose.model('OwnerRegistrationRequest', ownerRegistrationRequestSchema);

module.exports = OwnerRegistrationRequest;