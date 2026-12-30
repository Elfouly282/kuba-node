const mongoose = require('mongoose');

const chatAlertSchema = new mongoose.Schema(
    {
        conversation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Conversation',
            required: true,
            index: true,
        },
        advertisement: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Advertisement',
            required: true,
            index: true,
        },
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        recipient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        text: {
            type: String,
            required: true,
            trim: true,
            maxlength: 4000,
        },
        matches: [
            {
                type: {
                    type: String,
                    enum: ['phone', 'email', 'link', 'handle', 'app', 'phrase'],
                },
                value: { type: String, trim: true },
            },
        ],
        action: {
            type: String,
            enum: ['send', 'edit'],
            default: 'send',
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

chatAlertSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ChatAlert', chatAlertSchema);
