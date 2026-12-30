const User = require('../auth/models/userModel');
const ChatAlert = require('./models/chatAlertModel');
const { notifyUser } = require('./chatNotify');

const idOf = (value) => String(value?._id || value?.id || value || '');

const personName = (user) => user?.name || 'مستخدم';

const presentAlert = (doc) => {
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    return {
        id: obj.id || obj._id,
        conversationId: idOf(obj.conversation),
        advertisementId: idOf(obj.advertisement),
        listingTitle: obj.advertisement?.titleAr || obj.advertisement?.title || '',
        sender: {
            id: idOf(obj.sender),
            name: obj.sender?.name || '',
        },
        recipient: {
            id: idOf(obj.recipient),
            name: obj.recipient?.name || '',
        },
        owner: {
            id: idOf(obj.owner),
            name: obj.owner?.name || '',
        },
        text: obj.text,
        matches: (obj.matches || []).map((item) => item.value).filter(Boolean),
        action: obj.action || 'send',
        conversationLocked: Boolean(obj.conversation?.locked),
        createdAt: obj.createdAt,
    };
};

const recordBlockedChatAttempt = async ({ conversation, sender, text, matches, action }) => {
    const senderId = idOf(sender);
    const guestId = idOf(conversation.guest);
    const ownerId = idOf(conversation.owner);
    const recipient = senderId === guestId ? conversation.owner : conversation.guest;
    const matchText = matches.map((item) => item.value).filter(Boolean).join('، ');

    const alert = await ChatAlert.create({
        conversation: conversation._id,
        advertisement: conversation.advertisement?._id || conversation.advertisement,
        sender: senderId,
        recipient: idOf(recipient),
        owner: ownerId,
        text,
        matches,
        action,
    });

    const populated = await ChatAlert.findById(alert._id)
        .populate('sender', 'name')
        .populate('recipient', 'name')
        .populate('owner', 'name')
        .populate('advertisement', 'title titleAr');

    const admins = await User.find({ role: 'admin' }).select('_id +active');
    const activeAdmins = admins.filter((item) => item.active !== false);
    const targets = new Set(activeAdmins.map((item) => String(item._id)));
    if (ownerId && ownerId !== senderId) targets.add(ownerId);

    const title = 'محاولة تواصل خارج الشات';
    const body = `${personName(sender)} حاول يبعت لـ ${personName(recipient)}: ${matchText || text}`.slice(0, 180);

    await Promise.all([...targets].map((userId) => notifyUser(userId, {
        title,
        body,
        data: {
            type: 'chat_alert',
            conversationId: String(conversation._id),
            advertisementId: String(conversation.advertisement?._id || conversation.advertisement),
            alertId: String(alert._id),
        },
    })));

    return presentAlert(populated);
};

module.exports = { recordBlockedChatAttempt, presentAlert };
