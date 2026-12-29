const Advertisement = require('./models/advertisementModel');
const Banner = require('../banners/models/bannerModel');
const Booking = require('../bookings/models/bookingModel');
const BlockedPeriod = require('../bookings/models/blockedPeriodModel');
const Room = require('../rooms/models/roomModel');
const User = require('../auth/models/userModel');
const OwnerRegistrationRequest = require('../owner-requests/models/ownerRegistrationRequestModel');
const Review = require('../reviews/models/reviewModel');
const Conversation = require('../chat/models/conversationModel');
const Message = require('../chat/models/messageModel');
const chatRealtime = require('../chat/chatRealtime');
const { deleteImageFile } = require('../../utils/imageUrl');
const { deleteSpaceImages } = require('../listings/listingSpaces');

const deleteStoredImages = (doc, fields) => {
    fields.forEach((field) => {
        const value = doc?.[field];
        if (Array.isArray(value)) value.forEach((img) => deleteImageFile(img));
        else if (value) deleteImageFile(value);
    });
};

const collectAdvertisementIds = async (seedIds) => {
    const seen = new Set(seedIds.map((id) => String(id)));
    let frontier = [...seedIds];

    while (frontier.length) {
        const children = await Advertisement.find({ hotel: { $in: frontier } }).select('_id');
        frontier = [];
        children.forEach((child) => {
            const id = String(child._id);
            if (seen.has(id)) return;
            seen.add(id);
            frontier.push(child._id);
        });
    }

    return [...seen];
};

const purgeAdvertisements = async (seedIds) => {
    const ids = (seedIds || []).filter(Boolean);
    if (!ids.length) return [];

    const allIds = await collectAdvertisementIds(ids);
    const ads = await Advertisement.find({ _id: { $in: allIds } });
    ads.forEach((ad) => {
        deleteStoredImages(ad, ['image', 'images']);
        deleteSpaceImages(ad);
    });

    const rooms = await Room.find({ hotel: { $in: allIds } });
    rooms.forEach((room) => {
        deleteStoredImages(room, ['image', 'images']);
        deleteSpaceImages(room);
    });

    const banners = await Banner.find({ advertisementId: { $in: allIds } });
    banners.forEach((banner) => deleteStoredImages(banner, ['image']));

    await Banner.deleteMany({ advertisementId: { $in: allIds } });
    await Booking.deleteMany({
        $or: [
            { advertisement: { $in: allIds } },
            { 'items.advertisement': { $in: allIds } },
        ],
    });
    await BlockedPeriod.deleteMany({ advertisement: { $in: allIds } });
    await Room.deleteMany({ hotel: { $in: allIds } });
    await OwnerRegistrationRequest.deleteMany({ advertisement: { $in: allIds } });
    await User.updateMany({ wishlist: { $in: allIds } }, { $pull: { wishlist: { $in: allIds } } });
    await Review.deleteMany({ advertisement: { $in: allIds } });
    const conversations = await Conversation.find({ advertisement: { $in: allIds } }).select('_id guest owner');
    if (conversations.length) {
        await Promise.all(conversations.map((conversation) => chatRealtime.deleteConversationData(conversation)));
        await Message.deleteMany({ conversation: { $in: conversations.map((item) => item._id) } });
        await Conversation.deleteMany({ _id: { $in: conversations.map((item) => item._id) } });
    }
    await Advertisement.deleteMany({ _id: { $in: allIds } });

    return allIds;
};

module.exports = { purgeAdvertisements };
