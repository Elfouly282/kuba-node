const mongoose = require('mongoose');

const ownerRegistrationRequestSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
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

ownerRegistrationRequestSchema.index({ user: 1, status: 1 });
ownerRegistrationRequestSchema.index({ createdAt: -1 });

ownerRegistrationRequestSchema.set('toJSON', {
    virtuals: true,
    transform(_doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
    },
});

const OwnerRegistrationRequest = mongoose.model('OwnerRegistrationRequest', ownerRegistrationRequestSchema);

module.exports = OwnerRegistrationRequest;