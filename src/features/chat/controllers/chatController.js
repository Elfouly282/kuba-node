const mongoose = require('mongoose');
const Conversation = require('../models/conversationModel');
const Message = require('../models/messageModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Booking = require('../../bookings/models/bookingModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl } = require('../../../utils/imageUrl');
const { notifyUser } = require('../chatNotify');

const isValidId = (value) => mongoose.Types.ObjectId.isValid(value);

const person = (user) => {
    if (!user || typeof user !== 'object') return null;
    return {
        id: user._id || user.id,
        name: user.name || '',
        avatar: user.avatar ? getImageUrl(user.avatar) : '',
    };
};

const listingCard = (ad) => {
    if (!ad || typeof ad !== 'object') return { id: ad };
    return {
        id: ad._id || ad.id,
        title: ad.title || '',
        titleAr: ad.titleAr || '',
        image: ad.image ? getImageUrl(ad.image) : '',
    };
};

const presentConversation = (doc, userId) => {
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    const isGuest = String(obj.guest?._id || obj.guest) === String(userId);
    return {
        id: obj.id || obj._id,
        advertisement: listingCard(obj.advertisement),
        guest: person(obj.guest),
        owner: person(obj.owner),
        booking: obj.booking || null,
        lastMessage: obj.lastMessage || '',
        lastMessageAt: obj.lastMessageAt,
        unread: isGuest ? (obj.guestUnread || 0) : (obj.ownerUnread || 0),
        createdAt: obj.createdAt,
    };
};

const presentMessage = (doc) => {
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    return {
        id: obj.id || obj._id,
        conversation: obj.conversation,
        sender: person(obj.sender) || { id: obj.sender },
        text: obj.text,
        readAt: obj.readAt,
        createdAt: obj.createdAt,
    };
};

const populateConversation = (query) => query
    .populate('advertisement', 'title titleAr image owner')
    .populate('guest', 'name avatar')
    .populate('owner', 'name avatar');

const canAccess = (conversation, user) => {
    if (!conversation || !user) return false;
    if (user.role === 'admin') return true;
    const uid = String(user._id);
    return String(conversation.guest?._id || conversation.guest) === uid
        || String(conversation.owner?._id || conversation.owner) === uid;
};

const loadConversation = async (id, user) => {
    if (!isValidId(id)) throw new APIError('errors.invalidConversationId', 400);
    const conversation = await populateConversation(Conversation.findById(id));
    if (!conversation) throw new APIError('errors.conversationNotFound', 404);
    if (!canAccess(conversation, user)) throw new APIError('errors.forbidden', 403);
    return conversation;
};

exports.open = async (req, res, next) => {
    try {
        const advertisementId = req.body.advertisementId || req.body.advertisement;
        if (!isValidId(advertisementId)) {
            return next(new APIError('errors.invalidAdvertisementId', 400));
        }

        const ad = await Advertisement.findById(advertisementId).select('owner title titleAr image active status');
        if (!ad) return next(new APIError('errors.advertisementNotFound', 404));
        if (!ad.owner) return next(new APIError('errors.listingHasNoOwner', 400));
        if (String(ad.owner) === String(req.user._id)) {
            return next(new APIError('errors.cannotChatSelf', 400));
        }

        let bookingId = req.body.bookingId || req.body.booking || null;
        if (bookingId) {
            if (!isValidId(bookingId)) return next(new APIError('errors.invalidBookingId', 400));
            const booking = await Booking.findById(bookingId).select('user advertisement');
            if (!booking || String(booking.user) !== String(req.user._id)) {
                return next(new APIError('errors.bookingNotFound', 404));
            }
            if (String(booking.advertisement) !== String(ad._id)) {
                return next(new APIError('errors.invalidBookingId', 400));
            }
        }

        let conversation = await Conversation.findOne({
            guest: req.user._id,
            advertisement: ad._id,
        });

        if (!conversation) {
            conversation = await Conversation.create({
                advertisement: ad._id,
                guest: req.user._id,
                owner: ad.owner,
                booking: bookingId,
            });
        } else if (bookingId && !conversation.booking) {
            conversation.booking = bookingId;
            await conversation.save();
        }

        const populated = await populateConversation(Conversation.findById(conversation._id));
        SuccessResponse.ok(res, {
            data: { conversation: presentConversation(populated, req.user._id) },
        });
    } catch (err) {
        next(err);
    }
};

exports.list = async (req, res, next) => {
    try {
        const filter = {};
        if (req.user.role === 'admin' && req.adminChat) {
            // Admin dashboard sees every thread.
        } else if (req.user.role === 'owner' || req.user.role === 'advertiser') {
            filter.$or = [{ owner: req.user._id }, { guest: req.user._id }];
        } else {
            filter.guest = req.user._id;
        }

        const conversations = await populateConversation(
            Conversation.find(filter).sort({ lastMessageAt: -1, updatedAt: -1 })
        );

        SuccessResponse.ok(res, {
            results: conversations.length,
            data: {
                conversations: conversations.map((item) => presentConversation(item, req.user._id)),
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.getOne = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        SuccessResponse.ok(res, {
            data: { conversation: presentConversation(conversation, req.user._id) },
        });
    } catch (err) {
        next(err);
    }
};

exports.listMessages = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        let limit = parseInt(req.query.limit, 10);
        if (!Number.isFinite(limit) || limit < 1) limit = 50;
        limit = Math.min(limit, 100);

        const filter = { conversation: conversation._id };
        if (req.query.before && isValidId(req.query.before)) {
            const before = await Message.findById(req.query.before).select('createdAt');
            if (before) filter.createdAt = { $lt: before.createdAt };
        }

        const messages = await Message.find(filter)
            .populate('sender', 'name avatar')
            .sort({ createdAt: -1 })
            .limit(limit);

        SuccessResponse.ok(res, {
            results: messages.length,
            data: { messages: messages.reverse().map(presentMessage) },
        });
    } catch (err) {
        next(err);
    }
};

exports.sendMessage = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        const text = String(req.body?.text || '').trim();
        if (!text) return next(new APIError('validation.messageRequired', 400));
        if (text.length > 4000) return next(new APIError('validation.messageTooLong', 400));

        const message = await Message.create({
            conversation: conversation._id,
            sender: req.user._id,
            text,
        });

        const senderIsGuest = String(conversation.guest?._id || conversation.guest) === String(req.user._id);
        conversation.lastMessage = text.slice(0, 240);
        conversation.lastMessageAt = new Date();
        if (senderIsGuest) conversation.ownerUnread = (conversation.ownerUnread || 0) + 1;
        else conversation.guestUnread = (conversation.guestUnread || 0) + 1;
        await conversation.save();

        const populated = await Message.findById(message._id).populate('sender', 'name avatar');
        const recipientId = senderIsGuest
            ? (conversation.owner?._id || conversation.owner)
            : (conversation.guest?._id || conversation.guest);

        notifyUser(recipientId, {
            title: req.user.name || 'Kuba',
            body: text.slice(0, 120),
            data: {
                type: 'chat',
                conversationId: String(conversation._id),
                advertisementId: String(conversation.advertisement?._id || conversation.advertisement),
            },
        });

        SuccessResponse.created(res, {
            message: req.t('messages.messageSent'),
            data: { message: presentMessage(populated) },
        });
    } catch (err) {
        next(err);
    }
};

exports.markRead = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        const uid = String(req.user._id);
        const isGuest = String(conversation.guest?._id || conversation.guest) === uid;

        await Message.updateMany(
            { conversation: conversation._id, sender: { $ne: req.user._id }, readAt: null },
            { $set: { readAt: new Date() } }
        );

        if (isGuest) conversation.guestUnread = 0;
        else if (String(conversation.owner?._id || conversation.owner) === uid) conversation.ownerUnread = 0;
        await conversation.save();

        SuccessResponse.ok(res, {
            data: { conversation: presentConversation(conversation, req.user._id) },
        });
    } catch (err) {
        next(err);
    }
};

exports.markAdminList = (req, _res, next) => {
    req.adminChat = true;
    next();
};
