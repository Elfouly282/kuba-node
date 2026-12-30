const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema(
    {
        advertisement: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Advertisement',
            required: true,
            index: true,
        },
        guest: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
            default: null,
        },
        lastMessage: {
            type: String,
            trim: true,
            default: '',
        },
        lastMessageType: {
            type: String,
            enum: ['text', 'image'],
            default: 'text',
        },
        lastMessageDeleted: {
            type: Boolean,
            default: false,
        },
        lastMessageAt: {
            type: Date,
            default: Date.now,
            index: true,
        },
        hiddenFor: {
            type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
            default: [],
        },
        guestUnread: {
            type: Number,
            default: 0,
            min: 0,
        },
        ownerUnread: {
            type: Number,
            default: 0,
            min: 0,
        },
        locked: {
            type: Boolean,
            default: false,
            index: true,
        },
        lockedAt: {
            type: Date,
            default: null,
        },
        lockedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
        },
        lockReason: {
            type: String,
            trim: true,
            default: '',
            maxlength: 200,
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

conversationSchema.index({ guest: 1, advertisement: 1 }, { unique: true });

module.exports = mongoose.model('Conversation', conversationSchema);
