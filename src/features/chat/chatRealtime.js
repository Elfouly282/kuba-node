const firebase = require('../../../admin/config/firebase');
const { getImageUrl } = require('../../utils/imageUrl');

const iso = (value) => {
    if (!value) return null;
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

const plain = (value) => JSON.parse(JSON.stringify(value ?? null));

const idOf = (value) => String(value?._id || value?.id || value || '');

const db = () => firebase.firestore();

const conversationRef = (conversationId) => db().collection('conversations').doc(String(conversationId));

const messageRef = (conversationId, messageId) => conversationRef(conversationId).collection('messages').doc(String(messageId));

const inboxRef = (userId, conversationId) => db()
    .collection('inboxes')
    .doc(String(userId))
    .collection('conversations')
    .doc(String(conversationId));

const person = (user) => {
    if (!user || typeof user !== 'object') {
        return { id: idOf(user), name: '', avatar: '' };
    }
    return {
        id: idOf(user),
        name: user.name || '',
        avatar: user.avatar ? getImageUrl(user.avatar) : '',
    };
};

const conversationPayload = (conversation) => {
    const guestId = idOf(conversation.guest);
    const ownerId = idOf(conversation.owner);
    const hiddenFor = (conversation.hiddenFor || []).map(idOf);
    return plain({
        id: idOf(conversation),
        participantIds: [guestId, ownerId].filter(Boolean),
        guestId,
        ownerId,
        advertisementId: idOf(conversation.advertisement),
        advertisement: conversation.advertisement && typeof conversation.advertisement === 'object'
            ? {
                id: idOf(conversation.advertisement),
                title: conversation.advertisement.title || '',
                titleAr: conversation.advertisement.titleAr || '',
                image: conversation.advertisement.image ? getImageUrl(conversation.advertisement.image) : '',
            }
            : { id: idOf(conversation.advertisement) },
        guest: person(conversation.guest),
        owner: person(conversation.owner),
        bookingId: conversation.booking ? idOf(conversation.booking) : null,
        lastMessage: conversation.lastMessage || '',
        lastMessageType: conversation.lastMessageType || 'text',
        lastMessageDeleted: Boolean(conversation.lastMessageDeleted),
        lastMessageAt: iso(conversation.lastMessageAt),
        guestUnread: conversation.guestUnread || 0,
        ownerUnread: conversation.ownerUnread || 0,
        guestLastReadAt: iso(conversation.guestLastReadAt),
        ownerLastReadAt: iso(conversation.ownerLastReadAt),
        hiddenFor,
        locked: Boolean(conversation.locked),
        lockedAt: iso(conversation.lockedAt),
        lockReason: conversation.lockReason || '',
        updatedAt: iso(conversation.lastMessageAt || conversation.updatedAt || new Date()),
    });
};

const messagePayload = (message, conversationId) => {
    const reactions = (message.reactions || []).map((item) => ({
        emoji: item.emoji,
        count: item.count || (item.users || []).length || 0,
        users: item.users || [],
    }));
    return plain({
        id: idOf(message),
        conversationId: String(conversationId),
        senderId: idOf(message.sender),
        sender: message.sender && typeof message.sender === 'object' ? message.sender : { id: idOf(message.sender) },
        text: message.deleted ? '' : (message.text || ''),
        image: message.deleted ? '' : (message.image || ''),
        type: message.type || (message.image && !message.text ? 'image' : 'text'),
        replyTo: message.replyTo || null,
        reactions,
        deleted: Boolean(message.deleted),
        editedAt: iso(message.editedAt),
        readAt: iso(message.readAt),
        createdAt: iso(message.createdAt) || new Date().toISOString(),
        hiddenFor: (message.hiddenFor || []).map(idOf),
    });
};

const writeInbox = (batch, conversation, payload) => {
    [payload.guestId, payload.ownerId].forEach((userId) => {
        if (!userId) return;
        const unread = userId === payload.guestId ? payload.guestUnread : payload.ownerUnread;
        batch.set(inboxRef(userId, payload.id), {
            ...payload,
            unread,
            hidden: payload.hiddenFor.includes(userId),
        }, { merge: true });
    });
};

const syncConversation = async (conversation) => {
    if (!conversation) return;
    const payload = conversationPayload(conversation);
    const batch = db().batch();
    batch.set(conversationRef(payload.id), payload, { merge: true });
    writeInbox(batch, conversation, payload);
    await batch.commit();
};

const syncMessage = async (conversation, message) => {
    if (!conversation || !message) return;
    const conversationId = idOf(conversation);
    await messageRef(conversationId, idOf(message)).set(messagePayload(message, conversationId), { merge: true });
    await syncConversation(conversation);
};

const syncMessages = async (conversation, messages) => {
    if (!conversation) return;
    const conversationId = idOf(conversation);
    const list = messages || [];
    for (let i = 0; i < list.length; i += 400) {
        const batch = db().batch();
        list.slice(i, i + 400).forEach((message) => {
            batch.set(messageRef(conversationId, idOf(message)), messagePayload(message, conversationId), { merge: true });
        });
        await batch.commit();
    }
    await syncConversation(conversation);
};

const markMessagesRead = async (conversation, messageIds, readAt, readerIsGuest) => {
    if (!conversation) return;
    const conversationId = idOf(conversation);
    const stamp = iso(readAt) || new Date().toISOString();
    const ids = (messageIds || []).map(String);
    for (let i = 0; i < ids.length; i += 400) {
        const batch = db().batch();
        ids.slice(i, i + 400).forEach((messageId) => {
            batch.set(messageRef(conversationId, messageId), { readAt: stamp }, { merge: true });
        });
        await batch.commit();
    }
    const patch = readerIsGuest
        ? { guestUnread: 0, guestLastReadAt: stamp }
        : { ownerUnread: 0, ownerLastReadAt: stamp };
    conversation.guestUnread = readerIsGuest ? 0 : conversation.guestUnread;
    conversation.ownerUnread = readerIsGuest ? conversation.ownerUnread : 0;
    if (readerIsGuest) conversation.guestLastReadAt = readAt;
    else conversation.ownerLastReadAt = readAt;
    const payload = { ...conversationPayload(conversation), ...patch };
    const batch = db().batch();
    batch.set(conversationRef(conversationId), patch, { merge: true });
    writeInbox(batch, conversation, payload);
    await batch.commit();
};

const deleteConversationData = async (conversation) => {
    const conversationId = idOf(conversation);
    const guestId = idOf(conversation.guest);
    const ownerId = idOf(conversation.owner);
    const messages = conversationRef(conversationId).collection('messages');
    while (true) {
        const snap = await messages.limit(200).get();
        if (snap.empty) break;
        const batch = db().batch();
        snap.docs.forEach((doc) => batch.delete(doc.ref));
        await batch.commit();
        if (snap.size < 200) break;
    }
    const batch = db().batch();
    batch.delete(conversationRef(conversationId));
    if (guestId) batch.delete(inboxRef(guestId, conversationId));
    if (ownerId) batch.delete(inboxRef(ownerId, conversationId));
    await batch.commit();
};

const listenMessages = (conversationId, onChange, onError) => conversationRef(conversationId)
    .collection('messages')
    .orderBy('createdAt', 'asc')
    .onSnapshot(
        (snap) => onChange(snap.docs.map((doc) => doc.data())),
        onError
    );

const listenInbox = (user, adminView, onChange, onError) => {
    const query = (adminView && user?.role === 'admin')
        ? db().collection('conversations').orderBy('updatedAt', 'desc').limit(80)
        : db().collection('inboxes').doc(idOf(user)).collection('conversations').orderBy('updatedAt', 'desc').limit(80);
    return query.onSnapshot(
        (snap) => onChange(snap.docs.map((doc) => doc.data())),
        onError
    );
};

const safe = (work) => Promise.resolve()
    .then(work)
    .catch((err) => {
        console.error('CHAT REALTIME:', err.message);
    });

module.exports = {
    syncConversation: (conversation) => safe(() => syncConversation(conversation)),
    syncMessage: (conversation, message) => safe(() => syncMessage(conversation, message)),
    syncMessages: (conversation, messages) => safe(() => syncMessages(conversation, messages)),
    markMessagesRead: (conversation, messageIds, readAt, readerIsGuest) => safe(() => markMessagesRead(conversation, messageIds, readAt, readerIsGuest)),
    deleteConversationData: (conversation) => safe(() => deleteConversationData(conversation)),
    listenMessages,
    listenInbox,
};
