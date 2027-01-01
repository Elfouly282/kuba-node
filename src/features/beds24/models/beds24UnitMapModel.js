const mongoose = require('mongoose');

const beds24UnitMapSchema = new mongoose.Schema(
    {
        advertisement: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Advertisement',
            required: true,
            index: true,
        },
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Room',
            default: null,
            index: true,
        },
        unitCode: {
            type: String,
            trim: true,
            default: '',
            index: true,
        },
        propertyId: {
            type: Number,
            required: true,
            index: true,
        },
        roomId: {
            type: Number,
            required: true,
            unique: true,
        },
        mode: {
            type: String,
            enum: ['test', 'live'],
            default: 'test',
            index: true,
        },
        syncBookings: {
            type: Boolean,
            default: true,
        },
        syncInventory: {
            type: Boolean,
            default: true,
        },
        active: {
            type: Boolean,
            default: true,
            index: true,
        },
        notes: {
            type: String,
            trim: true,
            default: '',
        },
        lastSyncedAt: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

beds24UnitMapSchema.index({ advertisement: 1, room: 1 }, { unique: true });

module.exports = mongoose.model('Beds24UnitMap', beds24UnitMapSchema);
