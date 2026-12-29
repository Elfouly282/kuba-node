const mongoose = require('mongoose');

const score = {
    type: Number,
    min: 1,
    max: 5,
};

const reviewSchema = new mongoose.Schema(
    {
        advertisement: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Advertisement',
            required: true,
            index: true,
        },
        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
            required: true,
            unique: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
            index: true,
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        comment: {
            type: String,
            trim: true,
            default: '',
            maxlength: 2000,
        },
        cleanliness: score,
        accuracy: score,
        checkIn: score,
        communication: score,
        location: score,
        value: score,
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'approved',
            index: true,
        },
        reviewedAt: {
            type: Date,
            default: null,
        },
        reviewedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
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
    }
);

reviewSchema.index({ advertisement: 1, createdAt: -1 });
reviewSchema.index({ owner: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model('Review', reviewSchema);
