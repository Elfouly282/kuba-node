const mongoose = require('mongoose');
const Beds24UnitMap = require('./models/beds24UnitMapModel');
const Advertisement = require('../advertisements/models/advertisementModel');
const Room = require('../rooms/models/roomModel');
const APIError = require('../../utils/apiError');
const { beds24Config } = require('./config');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const presentMapping = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    return {
        id: obj.id || obj._id,
        advertisement: obj.advertisement,
        room: obj.room || null,
        unitCode: obj.unitCode || '',
        propertyId: obj.propertyId,
        roomId: obj.roomId,
        mode: obj.mode,
        syncBookings: obj.syncBookings !== false,
        syncInventory: obj.syncInventory !== false,
        active: obj.active !== false,
        notes: obj.notes || '',
        lastSyncedAt: obj.lastSyncedAt || null,
        createdAt: obj.createdAt,
        updatedAt: obj.updatedAt,
    };
};

const mappingEligible = (mapping, config = beds24Config()) => {
    if (!mapping || mapping.active === false) return false;
    if (!config.enabled) return false;
    if (!config.live && mapping.mode !== 'test') return false;
    return true;
};

const findMappingForListing = async (advertisementId, roomId = null) => {
    const filter = { advertisement: advertisementId, active: true };
    if (roomId) filter.room = roomId;
    else filter.$or = [{ room: null }, { room: { $exists: false } }];
    return Beds24UnitMap.findOne(filter);
};

const findMappingByRoomId = (roomId) => Beds24UnitMap.findOne({ roomId: Number(roomId), active: true });

const assertListing = async (advertisementId, roomId) => {
    if (!isValidId(advertisementId)) throw new APIError('errors.invalidAdvertisementId', 400);
    const ad = await Advertisement.findById(advertisementId).select('_id');
    if (!ad) throw new APIError('errors.advertisementNotFound', 404);
    if (!roomId) return { ad, room: null };
    if (!isValidId(roomId)) throw new APIError('errors.invalidRoomId', 400);
    const room = await Room.findById(roomId).select('hotel');
    if (!room) throw new APIError('errors.roomNotFound', 404);
    if (String(room.hotel) !== String(ad._id)) throw new APIError('errors.roomDoesNotBelongToHotel', 400);
    return { ad, room };
};

const upsertMapping = async (input = {}) => {
    const { ad, room } = await assertListing(input.advertisement, input.room);
    const propertyId = Number(input.propertyId);
    const roomId = Number(input.roomId);
    if (!propertyId || !roomId) throw new APIError('errors.beds24IdsRequired', 400);

    const payload = {
        advertisement: ad._id,
        room: room ? room._id : null,
        unitCode: String(input.unitCode || '').trim(),
        propertyId,
        roomId,
        mode: input.mode === 'live' ? 'live' : 'test',
        syncBookings: input.syncBookings !== false,
        syncInventory: input.syncInventory !== false,
        active: input.active !== false,
        notes: String(input.notes || '').trim(),
    };

    const mapping = await Beds24UnitMap.findOneAndUpdate(
        { advertisement: ad._id, room: room ? room._id : null },
        payload,
        { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
    );
    return mapping;
};

const listMappings = () => Beds24UnitMap.find({}).sort({ unitCode: 1, createdAt: -1 });

const getMapping = async (id) => {
    if (!isValidId(id)) throw new APIError('errors.beds24MappingNotFound', 404);
    const mapping = await Beds24UnitMap.findById(id);
    if (!mapping) throw new APIError('errors.beds24MappingNotFound', 404);
    return mapping;
};

const removeMapping = async (id) => {
    const mapping = await getMapping(id);
    await mapping.deleteOne();
    return mapping;
};

module.exports = {
    presentMapping,
    mappingEligible,
    findMappingForListing,
    findMappingByRoomId,
    upsertMapping,
    listMappings,
    getMapping,
    removeMapping,
};
