const mongoose = require('mongoose');
const Conversation = require('../models/conversationModel');
const Message = require('../models/messageModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Booking = require('../../bookings/models/bookingModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl, deleteImageFile } = require('../../../utils/imageUrl');
const { notifyUser } = require('../chatNotify');
const chatRealtime = require('../chatRealtime');
const { inspectChatText } = require('../chatFilter');
const ChatAlert = require('../models/chatAlertModel');
const { recordBlockedChatAttempt, presentAlert } = require('../chatAlert');

const EDIT_WINDOW_MS = 15 * 60 * 1000;
const ALLOWED_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

const isValidId = (value) => mongoose.Types.ObjectId.isValid(value);

const normalizeEmoji = (value) => String(value || '').replace(/\uFE0F/g, '').trim();

const canonicalEmoji = (value) => {
    const incoming = normalizeEmoji(value);
    return ALLOWED_REACTIONS.find((emoji) => normalizeEmoji(emoji) === incoming) || null;
};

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
        lastMessageType: obj.lastMessageType || 'text',
        lastMessageDeleted: Boolean(obj.lastMessageDeleted),
        lastMessageAt: obj.lastMessageAt,
        unread: isGuest ? (obj.guestUnread || 0) : (obj.ownerUnread || 0),
        locked: Boolean(obj.locked),
        lockedAt: obj.lockedAt || null,
        lockReason: obj.lockReason || '',
        createdAt: obj.createdAt,
    };
};

const presentReply = (reply) => {
    if (!reply) return null;
    if (typeof reply !== 'object') return { id: reply };
    const deleted = Boolean(reply.deletedAt);
    return {
        id: reply._id || reply.id,
        sender: person(reply.sender) || { id: reply.sender },
        text: deleted ? '' : (reply.text || ''),
        image: deleted || !reply.image ? '' : getImageUrl(reply.image),
        deleted,
    };
};

const presentReactions = (reactions, userId) => {
    const groups = new Map();
    (reactions || []).forEach((item) => {
        const emoji = item.emoji;
        if (!emoji) return;
        if (!groups.has(emoji)) groups.set(emoji, []);
        groups.get(emoji).push(item);
    });
    return [...groups.entries()].map(([emoji, items]) => ({
        emoji,
        count: items.length,
        me: items.some((item) => String(item.user?._id || item.user) === String(userId)),
        users: items.map((item) => person(item.user) || { id: item.user }),
    }));
};

const presentMessage = (doc, user) => {
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    const deleted = Boolean(obj.deletedAt);
    const senderId = obj.sender?._id || obj.sender;
    const mine = String(senderId) === String(user?._id);
    const createdAt = obj.createdAt ? new Date(obj.createdAt).getTime() : 0;
    const withinEditWindow = createdAt && (Date.now() - createdAt) <= EDIT_WINDOW_MS;
    return {
        id: obj.id || obj._id,
        conversation: obj.conversation,
        sender: person(obj.sender) || { id: obj.sender },
        text: deleted ? '' : (obj.text || ''),
        image: deleted || !obj.image ? '' : getImageUrl(obj.image),
        type: obj.image && !obj.text ? 'image' : 'text',
        replyTo: presentReply(obj.replyTo),
        reactions: deleted ? [] : presentReactions(obj.reactions, user?._id),
        deleted,
        editedAt: deleted ? null : (obj.editedAt || null),
        mine,
        canEdit: mine && !deleted && withinEditWindow,
        canDeleteEveryone: !deleted && (mine || user?.role === 'admin'),
        readAt: obj.readAt,
        createdAt: obj.createdAt,
        hiddenFor: obj.hiddenFor || [],
    };
};

const populateConversation = (query) => query
    .populate('advertisement', 'title titleAr image owner')
    .populate('guest', 'name avatar')
    .populate('owner', 'name avatar');

const populateMessage = (query) => query
    .populate('sender', 'name avatar')
    .populate({
        path: 'replyTo',
        populate: { path: 'sender', select: 'name avatar' },
    })
    .populate('reactions.user', 'name avatar');

const canAccess = (conversation, user) => {
    if (!conversation || !user) return false;
    if (user.role === 'admin') return true;
    const uid = String(user._id);
    return String(conversation.guest?._id || conversation.guest) === uid
        || String(conversation.owner?._id || conversation.owner) === uid;
};

const isAdminViewer = (user) => user?.role === 'admin';

const assertChatWritable = (conversation, user) => {
    if (conversation?.locked && !isAdminViewer(user)) {
        throw new APIError('errors.conversationLocked', 403);
    }
};

const loadConversation = async (id, user) => {
    if (!isValidId(id)) throw new APIError('errors.invalidConversationId', 400);
    const conversation = await populateConversation(Conversation.findById(id));
    if (!conversation) throw new APIError('errors.conversationNotFound', 404);
    if (!canAccess(conversation, user)) throw new APIError('errors.forbidden', 403);
    return conversation;
};

const loadMessage = async (conversation, messageId, user) => {
    if (!isValidId(messageId)) throw new APIError('errors.invalidMessageId', 400);
    const message = await populateMessage(Message.findOne({
        _id: messageId,
        conversation: conversation._id,
    }));
    if (!message) throw new APIError('errors.messageNotFound', 404);
    if (!isAdminViewer(user)) {
        const hidden = (message.hiddenFor || []).some((id) => String(id) === String(user._id));
        if (hidden) throw new APIError('errors.messageNotFound', 404);
    }
    return message;
};

const uploadedImagePath = (req) => (req.file ? `chat/${req.file.filename}` : '');

const discardUpload = (req) => {
    const image = uploadedImagePath(req);
    if (image) deleteImageFile(image);
};

const refreshConversationPreview = async (conversation) => {
    const last = await Message.findOne({ conversation: conversation._id }).sort({ createdAt: -1 });
    if (!last) {
        conversation.lastMessage = '';
        conversation.lastMessageType = 'text';
        conversation.lastMessageDeleted = false;
        conversation.lastMessageAt = conversation.createdAt || new Date();
        return;
    }
    conversation.lastMessageAt = last.createdAt;
    conversation.lastMessageDeleted = Boolean(last.deletedAt);
    if (last.deletedAt) {
        conversation.lastMessage = '';
        conversation.lastMessageType = last.image ? 'image' : 'text';
        return;
    }
    conversation.lastMessage = (last.text || '').slice(0, 240);
    conversation.lastMessageType = last.image && !last.text ? 'image' : 'text';
};

const unhideConversation = (conversation, userIds = []) => {
    const hidden = new Set((conversation.hiddenFor || []).map((id) => String(id)));
    userIds.filter(Boolean).forEach((id) => hidden.delete(String(id)));
    conversation.hiddenFor = [...hidden];
};

const notifyPreview = (text, image) => {
    if (text) return text.slice(0, 120);
    if (image) return '📷';
    return '';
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
        } else {
            if (bookingId && !conversation.booking) conversation.booking = bookingId;
            unhideConversation(conversation, [req.user._id]);
            await conversation.save();
        }

        const populated = await populateConversation(Conversation.findById(conversation._id));
        await chatRealtime.syncConversation(populated);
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
            filter.hiddenFor = { $ne: req.user._id };
        } else {
            filter.guest = req.user._id;
            filter.hiddenFor = { $ne: req.user._id };
        }

        const conversations = await populateConversation(
            Conversation.find(filter).sort({ lastMessageAt: -1, updatedAt: -1 })
        );
        await Promise.all(conversations.map((item) => chatRealtime.syncConversation(item)));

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
        await chatRealtime.syncConversation(conversation);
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
        if (!isAdminViewer(req.user)) filter.hiddenFor = { $ne: req.user._id };
        if (req.query.before && isValidId(req.query.before)) {
            const before = await Message.findById(req.query.before).select('createdAt');
            if (before) filter.createdAt = { $lt: before.createdAt };
        }

        const messages = await populateMessage(
            Message.find(filter)
                .sort({ createdAt: -1 })
                .limit(limit)
        );
        const ordered = messages.reverse();
        await chatRealtime.syncMessages(conversation, ordered.map((item) => presentMessage(item, req.user)));

        SuccessResponse.ok(res, {
            results: ordered.length,
            data: { messages: ordered.map((item) => presentMessage(item, req.user)) },
        });
    } catch (err) {
        next(err);
    }
};

exports.sendMessage = async (req, res, next) => {
    let saved = false;
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        try {
            assertChatWritable(conversation, req.user);
        } catch (lockErr) {
            discardUpload(req);
            return next(lockErr);
        }
        const text = String(req.body?.text || '').trim();
        const image = uploadedImagePath(req);
        if (!text && !image) {
            discardUpload(req);
            return next(new APIError('validation.messageRequired', 400));
        }
        if (text.length > 4000) {
            discardUpload(req);
            return next(new APIError('validation.messageTooLong', 400));
        }

        const inspection = inspectChatText(text);
        if (inspection.blocked) {
            discardUpload(req);
            try {
                await recordBlockedChatAttempt({
                    conversation,
                    sender: req.user,
                    text,
                    matches: inspection.matches,
                    action: 'send',
                });
            } catch (alertErr) {
                console.error('CHAT ALERT ERROR:', alertErr.message);
            }
            return next(new APIError('validation.contactSharingBlocked', 400, {
                matches: inspection.matches.map((item) => item.value).join('، '),
            }));
        }

        let replyTo = null;
        const replyToId = req.body?.replyTo || req.body?.replyToId;
        if (replyToId) {
            if (!isValidId(replyToId)) {
                discardUpload(req);
                return next(new APIError('errors.invalidMessageId', 400));
            }
            const original = await Message.findOne({
                _id: replyToId,
                conversation: conversation._id,
            }).select('_id');
            if (!original) {
                discardUpload(req);
                return next(new APIError('errors.messageNotFound', 404));
            }
            replyTo = original._id;
        }

        const message = await Message.create({
            conversation: conversation._id,
            sender: req.user._id,
            text,
            image,
            replyTo,
        });
        saved = true;

        const senderIsGuest = String(conversation.guest?._id || conversation.guest) === String(req.user._id);
        conversation.lastMessage = text.slice(0, 240);
        conversation.lastMessageType = image && !text ? 'image' : 'text';
        conversation.lastMessageDeleted = false;
        conversation.lastMessageAt = new Date();
        unhideConversation(conversation, [
            conversation.guest?._id || conversation.guest,
            conversation.owner?._id || conversation.owner,
        ]);
        if (senderIsGuest) conversation.ownerUnread = (conversation.ownerUnread || 0) + 1;
        else conversation.guestUnread = (conversation.guestUnread || 0) + 1;
        await conversation.save();

        const populated = await populateMessage(Message.findById(message._id));
        await chatRealtime.syncMessage(conversation, presentMessage(populated, req.user));
        const recipientId = senderIsGuest
            ? (conversation.owner?._id || conversation.owner)
            : (conversation.guest?._id || conversation.guest);

        notifyUser(recipientId, {
            title: req.user.name || 'Kuba',
            body: notifyPreview(text, image),
            data: {
                type: 'chat',
                conversationId: String(conversation._id),
                advertisementId: String(conversation.advertisement?._id || conversation.advertisement),
            },
        });

        SuccessResponse.created(res, {
            message: req.t('messages.messageSent'),
            data: { message: presentMessage(populated, req.user) },
        });
    } catch (err) {
        if (!saved) discardUpload(req);
        next(err);
    }
};

exports.editMessage = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        assertChatWritable(conversation, req.user);
        const message = await loadMessage(conversation, req.params.messageId, req.user);
        if (String(message.sender?._id || message.sender) !== String(req.user._id)) {
            return next(new APIError('errors.cannotEditMessage', 403));
        }
        if (message.deletedAt) return next(new APIError('errors.messageDeleted', 400));
        if ((Date.now() - new Date(message.createdAt).getTime()) > EDIT_WINDOW_MS) {
            return next(new APIError('errors.messageEditExpired', 400));
        }

        const text = String(req.body?.text || '').trim();
        if (!text && !message.image) return next(new APIError('validation.messageRequired', 400));
        if (text.length > 4000) return next(new APIError('validation.messageTooLong', 400));

        const inspection = inspectChatText(text);
        if (inspection.blocked) {
            try {
                await recordBlockedChatAttempt({
                    conversation,
                    sender: req.user,
                    text,
                    matches: inspection.matches,
                    action: 'edit',
                });
            } catch (alertErr) {
                console.error('CHAT ALERT ERROR:', alertErr.message);
            }
            return next(new APIError('validation.contactSharingBlocked', 400, {
                matches: inspection.matches.map((item) => item.value).join('، '),
            }));
        }

        message.text = text;
        message.editedAt = new Date();
        await message.save();

        const last = await Message.findOne({ conversation: conversation._id }).sort({ createdAt: -1 }).select('_id');
        if (last && String(last._id) === String(message._id)) {
            await refreshConversationPreview(conversation);
            await conversation.save();
        }

        const populated = await populateMessage(Message.findById(message._id));
        await chatRealtime.syncMessage(conversation, presentMessage(populated, req.user));
        SuccessResponse.ok(res, {
            message: req.t('messages.messageUpdated'),
            data: { message: presentMessage(populated, req.user) },
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteMessage = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        const message = await loadMessage(conversation, req.params.messageId, req.user);
        const mine = String(message.sender?._id || message.sender) === String(req.user._id);
        const requested = String(req.query.scope || req.body?.scope || '').toLowerCase();
        const everyone = requested === 'everyone' || (!requested && (mine || req.user.role === 'admin'));

        if (everyone) {
            if (!mine && req.user.role !== 'admin') {
                return next(new APIError('errors.cannotDeleteMessage', 403));
            }
            if (!message.deletedAt) {
                if (message.image) deleteImageFile(message.image);
                message.text = '';
                message.image = '';
                message.reactions = [];
                message.deletedAt = new Date();
                message.deletedBy = req.user._id;
                await message.save();
                await refreshConversationPreview(conversation);
                await conversation.save();
            }
            const populated = await populateMessage(Message.findById(message._id));
            await chatRealtime.syncMessage(conversation, presentMessage(populated, req.user));
            return SuccessResponse.ok(res, {
                message: req.t('messages.messageDeleted'),
                data: { message: presentMessage(populated, req.user) },
            });
        }

        const hidden = new Set((message.hiddenFor || []).map((id) => String(id)));
        hidden.add(String(req.user._id));
        message.hiddenFor = [...hidden];
        await message.save();
        const hiddenMessage = await populateMessage(Message.findById(message._id));
        await chatRealtime.syncMessage(conversation, presentMessage(hiddenMessage, req.user));

        SuccessResponse.ok(res, {
            message: req.t('messages.messageHidden'),
            data: { messageId: message._id, hidden: true },
        });
    } catch (err) {
        next(err);
    }
};

exports.reactToMessage = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        assertChatWritable(conversation, req.user);
        const message = await loadMessage(conversation, req.params.messageId, req.user);
        if (message.deletedAt) return next(new APIError('errors.messageDeleted', 400));

        const emoji = canonicalEmoji(req.body?.emoji);
        if (!emoji) return next(new APIError('validation.invalidReaction', 400));

        const uid = String(req.user._id);
        const existing = (message.reactions || []).find((item) => String(item.user?._id || item.user) === uid);
        if (existing && existing.emoji === emoji) {
            message.reactions = message.reactions.filter((item) => String(item.user?._id || item.user) !== uid);
        } else if (existing) {
            existing.emoji = emoji;
        } else {
            message.reactions.push({ user: req.user._id, emoji });
        }
        await message.save();

        const populated = await populateMessage(Message.findById(message._id));
        await chatRealtime.syncMessage(conversation, presentMessage(populated, req.user));
        SuccessResponse.ok(res, {
            data: { message: presentMessage(populated, req.user) },
        });
    } catch (err) {
        next(err);
    }
};

exports.removeReaction = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        assertChatWritable(conversation, req.user);
        const message = await loadMessage(conversation, req.params.messageId, req.user);
        const uid = String(req.user._id);
        message.reactions = (message.reactions || []).filter((item) => String(item.user?._id || item.user) !== uid);
        await message.save();

        const populated = await populateMessage(Message.findById(message._id));
        await chatRealtime.syncMessage(conversation, presentMessage(populated, req.user));
        SuccessResponse.ok(res, {
            data: { message: presentMessage(populated, req.user) },
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteConversation = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        if (req.user.role === 'admin' && req.adminChat) {
            const messages = await Message.find({ conversation: conversation._id }).select('image');
            messages.forEach((item) => {
                if (item.image) deleteImageFile(item.image);
            });
            await Message.deleteMany({ conversation: conversation._id });
            await Conversation.deleteOne({ _id: conversation._id });
            await chatRealtime.deleteConversationData(conversation);
            return SuccessResponse.ok(res, {
                message: req.t('messages.conversationDeleted'),
            });
        }

        const hidden = new Set((conversation.hiddenFor || []).map((id) => String(id)));
        hidden.add(String(req.user._id));
        conversation.hiddenFor = [...hidden];
        await conversation.save();
        await chatRealtime.syncConversation(conversation);

        SuccessResponse.ok(res, {
            message: req.t('messages.conversationHidden'),
            data: { conversationId: conversation._id, hidden: true },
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

        const unread = await Message.find({
            conversation: conversation._id,
            sender: { $ne: req.user._id },
            readAt: null,
        }).select('_id');
        const readAt = new Date();
        await Message.updateMany(
            { conversation: conversation._id, sender: { $ne: req.user._id }, readAt: null },
            { $set: { readAt } }
        );

        if (isGuest) conversation.guestUnread = 0;
        else if (String(conversation.owner?._id || conversation.owner) === uid) conversation.ownerUnread = 0;
        await conversation.save();
        await chatRealtime.markMessagesRead(
            conversation,
            unread.map((item) => item._id),
            readAt,
            isGuest
        );

        SuccessResponse.ok(res, {
            data: { conversation: presentConversation(conversation, req.user._id) },
        });
    } catch (err) {
        next(err);
    }
};

const openLiveStream = (res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();
};

const writeLiveEvent = (res, event, data) => {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
};

exports.liveInbox = async (req, res, next) => {
    try {
        openLiveStream(res);
        const stop = chatRealtime.listenInbox(
            req.user,
            Boolean(req.adminChat),
            (conversations) => {
                const uid = String(req.user._id);
                const visible = conversations.filter((item) => {
                    if (req.user.role === 'admin' && req.adminChat) return true;
                    return !(item.hiddenFor || []).map(String).includes(uid);
                }).map((item) => ({
                    id: item.id,
                    advertisement: item.advertisement,
                    guest: item.guest,
                    owner: item.owner,
                    booking: item.bookingId || null,
                    lastMessage: item.lastMessage || '',
                    lastMessageType: item.lastMessageType || 'text',
                    lastMessageDeleted: Boolean(item.lastMessageDeleted),
                    lastMessageAt: item.lastMessageAt,
                    unread: String(item.guestId) === uid ? (item.guestUnread || 0) : (item.ownerUnread || 0),
                    locked: Boolean(item.locked),
                    lockReason: item.lockReason || '',
                    createdAt: item.updatedAt,
                }));
                writeLiveEvent(res, 'conversations', { conversations: visible });
            },
            (err) => writeLiveEvent(res, 'error', { message: err.message })
        );
        const heartbeat = setInterval(() => res.write(': ping\n\n'), 25000);
        req.on('close', () => {
            clearInterval(heartbeat);
            stop();
        });
    } catch (err) {
        next(err);
    }
};

exports.liveMessages = async (req, res, next) => {
    try {
        const conversation = await loadConversation(req.params.id, req.user);
        openLiveStream(res);
        const uid = String(req.user._id);
        const stop = chatRealtime.listenMessages(
            conversation._id,
            (messages) => {
                const visible = messages.filter((item) => {
                    if (req.user.role === 'admin') return true;
                    return !(item.hiddenFor || []).map(String).includes(uid);
                }).map((item) => {
                    const mine = String(item.senderId || item.sender?.id) === uid;
                    const createdAt = item.createdAt ? new Date(item.createdAt).getTime() : 0;
                    return {
                        ...item,
                        conversation: item.conversationId || conversation._id,
                        mine,
                        canEdit: mine && !item.deleted && createdAt && (Date.now() - createdAt) <= EDIT_WINDOW_MS,
                        canDeleteEveryone: !item.deleted && (mine || req.user.role === 'admin'),
                        reactions: (item.reactions || []).map((reaction) => ({
                            ...reaction,
                            me: (reaction.users || []).some((user) => String(user.id || user) === uid),
                        })),
                    };
                });
                writeLiveEvent(res, 'messages', { messages: visible });
            },
            (err) => writeLiveEvent(res, 'error', { message: err.message })
        );
        const heartbeat = setInterval(() => res.write(': ping\n\n'), 25000);
        req.on('close', () => {
            clearInterval(heartbeat);
            stop();
        });
    } catch (err) {
        next(err);
    }
};

exports.listAlerts = async (req, res, next) => {
    try {
        const filter = {};
        if (!(req.user.role === 'admin' && req.adminChat)) {
            filter.owner = req.user._id;
        }

        if (req.query.conversation && isValidId(req.query.conversation)) {
            filter.conversation = req.query.conversation;
        }

        const limit = Math.min(Math.max(Number(req.query.limit) || 100, 1), 200);
        const alerts = await ChatAlert.find(filter)
            .populate('sender', 'name')
            .populate('recipient', 'name')
            .populate('owner', 'name')
            .populate('advertisement', 'title titleAr')
            .populate('conversation', 'locked')
            .sort({ createdAt: -1 })
            .limit(limit);

        SuccessResponse.ok(res, {
            results: alerts.length,
            data: { alerts: alerts.map(presentAlert) },
        });
    } catch (err) {
        next(err);
    }
};

exports.setConversationLock = async (req, res, next) => {
    try {
        if (req.user.role !== 'admin') {
            return next(new APIError('errors.forbidden', 403));
        }
        const conversation = await loadConversation(req.params.id, req.user);
        const locked = req.body?.locked !== false && req.body?.locked !== 'false';
        conversation.locked = locked;
        conversation.lockedAt = locked ? new Date() : null;
        conversation.lockedBy = locked ? req.user._id : null;
        conversation.lockReason = locked ? String(req.body?.reason || '').trim().slice(0, 200) : '';
        await conversation.save();
        const populated = await populateConversation(Conversation.findById(conversation._id));
        await chatRealtime.syncConversation(populated);
        SuccessResponse.ok(res, {
            message: req.t(locked ? 'messages.conversationLocked' : 'messages.conversationUnlocked'),
            data: { conversation: presentConversation(populated, req.user._id) },
        });
    } catch (err) {
        next(err);
    }
};

exports.markAdminList = (req, _res, next) => {
    req.adminChat = true;
    next();
};
