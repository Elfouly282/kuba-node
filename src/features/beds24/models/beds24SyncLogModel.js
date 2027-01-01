const mongoose = require('mongoose');

const beds24SyncLogSchema = new mongoose.Schema(
    {
        direction: {
            type: String,
            enum: ['outbound', 'inbound'],
            required: true,
            index: true,
        },
        kind: {
            type: String,
            enum: ['booking', 'inventory', 'auth', 'properties'],
            required: true,
            index: true,
        },
        mapping: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Beds24UnitMap',
            default: null,
        },
        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
            default: null,
        },
        beds24BookingId: {
            type: String,
            default: '',
            index: true,
        },
        roomId: {
            type: Number,
            default: null,
            index: true,
        },
        dryRun: {
            type: Boolean,
            default: false,
        },
        success: {
            type: Boolean,
            default: false,
            index: true,
        },
        message: {
            type: String,
            default: '',
        },
        request: {
            type: mongoose.Schema.Types.Mixed,
            default: undefined,
        },
        response: {
            type: mongoose.Schema.Types.Mixed,
            default: undefined,
        },
    },
    { timestamps: true }
);

beds24SyncLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Beds24SyncLog', beds24SyncLogSchema);
