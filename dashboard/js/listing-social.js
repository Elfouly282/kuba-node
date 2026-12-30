/* Reviews, guest-owner chat, and listings map for the dashboard. */

const socialState = {
    reviews: [],
    conversations: [],
    activeConversationId: null,
    activeGuestId: null,
    activeOwnerId: null,
    activeConversation: null,
    chatQuery: '',
    chatFilter: 'all',
    pendingOpenId: null,
    replyTo: null,
    inboxLive: null,
    threadLive: null,
    map: null,
    markers: [],
};

const CHAT_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

const socialLang = () => (typeof state !== 'undefined' && state.lang === 'en' ? 'en' : 'ar');
const socialText = (ar, en) => (socialLang() === 'en' ? en : ar);
const socialEscape = (value) => (typeof escapeHtmlText === 'function' ? escapeHtmlText(value) : String(value ?? ''));

function reviewStars(rating) {
    const score = Math.max(0, Math.min(5, Number(rating) || 0));
    return `<span class="review-stars">${'★'.repeat(score)}${'☆'.repeat(5 - score)}</span>`;
}

async function loadReviewsTab() {
    const body = document.getElementById('reviews-table-body');
    if (!body) return;
    body.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-slate-400">${socialText('جاري تحميل التقييمات...', 'Loading reviews...')}</td></tr>`;
    try {
        const res = await apiFetch('/api/v1/admin/reviews?limit=50');
        socialState.reviews = (res.data?.reviews || []).slice().sort((a, b) => {
            const pendingA = (a.status || 'approved') === 'pending' ? 0 : 1;
            const pendingB = (b.status || 'approved') === 'pending' ? 0 : 1;
            return pendingA - pendingB;
        });
        if (!socialState.reviews.length) {
            body.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-slate-400">${socialText('لا توجد تقييمات بعد', 'No reviews yet')}</td></tr>`;
            return;
        }
        const canDelete = typeof isOwnerUser === 'function' ? !isOwnerUser() : true;
        body.innerHTML = socialState.reviews.map((review) => {
            const listing = review.listing?.titleAr || review.listing?.title || review.advertisement || '—';
            const guest = review.guest?.name || '—';
            const date = review.createdAt ? new Date(review.createdAt).toLocaleDateString(socialLang() === 'en' ? 'en-GB' : 'ar-EG') : '—';
            const pending = (review.status || 'approved') === 'pending';
            const statusLabel = pending
                ? socialText('بانتظار الموافقة', 'Pending approval')
                : socialText('ظاهر للضيوف', 'Visible to guests');
            const statusClass = pending ? 'text-amber-600 font-bold' : 'text-emerald-700 font-bold';
            const actions = [];
            if (pending) {
                actions.push(`<button type="button" class="btn-primary text-xs" onclick="approveDashboardReview('${review.id}')">${socialText('قبول', 'Approve')}</button>`);
                actions.push(`<button type="button" class="btn-danger text-xs" onclick="rejectDashboardReview('${review.id}')">${socialText('رفض', 'Reject')}</button>`);
            } else if (canDelete) {
                actions.push(`<button type="button" class="btn-danger text-xs" onclick="deleteDashboardReview('${review.id}')">${socialText('حذف', 'Delete')}</button>`);
            }
            return `<tr>
                <td class="p-3">${socialEscape(listing)}</td>
                <td class="p-3">${socialEscape(guest)}</td>
                <td class="p-3">${reviewStars(review.rating)} <span class="ms-1 font-bold">${socialEscape(review.rating)}</span></td>
                <td class="p-3">${socialEscape(review.comment || '—')}</td>
                <td class="p-3 ${statusClass}">${socialEscape(statusLabel)}</td>
                <td class="p-3">${socialEscape(date)}</td>
                <td class="p-3 text-center"><div class="flex items-center justify-center gap-2">${actions.join('') || '—'}</div></td>
            </tr>`;
        }).join('');
    } catch (err) {
        body.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-red-500">${socialEscape(err.message || socialText('تعذّر تحميل التقييمات', 'Could not load reviews'))}</td></tr>`;
    }
}

async function approveDashboardReview(id) {
    if (!id) return;
    try {
        await apiFetch(`/api/v1/admin/reviews/${id}/approve`, { method: 'PATCH' });
        showToast(socialText('تم قبول التقييم وأصبح ظاهر للضيوف', 'Review approved and visible to guests'), 'success');
        loadReviewsTab();
    } catch (err) {
        showToast(err.message || socialText('تعذّر قبول التقييم', 'Could not approve review'), 'error');
    }
}

async function rejectDashboardReview(id) {
    if (!id) return;
    if (!window.confirm(socialText('رفض هذا التقييم ومسحه؟ مش هيظهر للضيوف.', 'Reject and delete this review? Guests will not see it.'))) return;
    try {
        await apiFetch(`/api/v1/admin/reviews/${id}/reject`, { method: 'PATCH' });
        showToast(socialText('تم رفض التقييم وحذفه', 'Review rejected and deleted'), 'success');
        loadReviewsTab();
    } catch (err) {
        showToast(err.message || socialText('تعذّر رفض التقييم', 'Could not reject review'), 'error');
    }
}

async function deleteDashboardReview(id) {
    if (!id) return;
    if (!window.confirm(socialText('حذف هذا التقييم؟', 'Delete this review?'))) return;
    try {
        await apiFetch(`/api/v1/admin/reviews/${id}`, { method: 'DELETE' });
        showToast(socialText('تم حذف التقييم', 'Review deleted'), 'success');
        loadReviewsTab();
    } catch (err) {
        showToast(err.message || socialText('تعذّر حذف التقييم', 'Could not delete review'), 'error');
    }
}

function chatInitials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '؟';
    return parts.slice(0, 2).map((part) => part[0]).join('');
}

function chatAvatarHtml(person, fallbackName, size) {
    const name = person?.name || fallbackName || '';
    const sizeClass = size === 'sm' ? ' sm' : '';
    if (person?.avatar) {
        return `<span class="chat-avatar${sizeClass}"><img src="${socialEscape(person.avatar)}" alt=""></span>`;
    }
    return `<span class="chat-avatar${sizeClass}">${socialEscape(chatInitials(name))}</span>`;
}

function formatChatClock(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleTimeString(socialLang() === 'en' ? 'en-US' : 'ar-EG', {
        hour: 'numeric',
        minute: '2-digit',
    });
}

function formatChatDay(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (date.toDateString() === today.toDateString()) return socialText('اليوم', 'Today');
    if (date.toDateString() === yesterday.toDateString()) return socialText('أمس', 'Yesterday');
    return date.toLocaleDateString(socialLang() === 'en' ? 'en-GB' : 'ar-EG', {
        day: 'numeric',
        month: 'short',
    });
}

function formatChatListTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    if (date.toDateString() === new Date().toDateString()) return formatChatClock(value);
    return formatChatDay(value);
}

function conversationMatchesQuery(item, query) {
    if (!query) return true;
    const haystack = [
        item.advertisement?.titleAr,
        item.advertisement?.title,
        item.guest?.name,
        item.owner?.name,
        item.lastMessage,
    ].filter(Boolean).join(' ').toLowerCase();
    return haystack.includes(query);
}

function filterDashboardConversations(value) {
    socialState.chatQuery = String(value || '').trim().toLowerCase();
    renderConversationList();
}

function setDashboardChatFilter(filter) {
    socialState.chatFilter = filter === 'locked' ? 'locked' : 'all';
    document.querySelectorAll('.chat-filter-chip').forEach((button) => {
        button.classList.toggle('active', button.dataset.chatFilter === socialState.chatFilter);
    });
    renderConversationList();
}

const isDashboardAdmin = () => typeof state !== 'undefined' && state.user?.role === 'admin';

function renderConversationList() {
    const list = document.getElementById('chat-thread-list');
    if (!list) return;
    const items = socialState.conversations.filter((item) => {
        if (socialState.chatFilter === 'locked' && !item.locked) return false;
        return conversationMatchesQuery(item, socialState.chatQuery);
    });
    if (!socialState.conversations.length) {
        list.innerHTML = `<div class="chat-empty-inline">${socialText('لا توجد محادثات بعد', 'No conversations yet')}</div>`;
        return;
    }
    if (!items.length) {
        const empty = socialState.chatFilter === 'locked' && !socialState.chatQuery
            ? socialText('مفيش شاتات مقفولة', 'No closed chats')
            : socialText('لا توجد نتائج للبحث', 'No matching conversations');
        list.innerHTML = `<div class="chat-empty-inline">${empty}</div>`;
        return;
    }
    list.innerHTML = items.map((item) => {
        const listing = item.advertisement?.titleAr || item.advertisement?.title || socialText('إعلان', 'Listing');
        const guestName = item.guest?.name || socialText('ضيف', 'Guest');
        const ownerName = item.owner?.name || socialText('صاحب الإعلان', 'Owner');
        const unread = item.unread ? `<span class="chat-unread">${item.unread}</span>` : '';
        const active = String(item.id) === String(socialState.activeConversationId) ? ' active' : '';
        const preview = item.lastMessageDeleted
            ? socialText('تم حذف الرسالة', 'Message deleted')
            : (item.lastMessage || (item.lastMessageType === 'image' ? socialText('صورة', 'Photo') : socialText('لا توجد رسائل', 'No messages')));
        return `<button type="button" class="chat-thread-item${active}" onclick="openDashboardConversation('${item.id}')">
            ${chatAvatarHtml(item.guest, guestName)}
            <span class="chat-thread-body">
                <span class="chat-thread-top">
                    <span class="chat-thread-name">${socialEscape(guestName)}${item.locked ? `<span class="chat-locked-pill">${socialText('مقفولة', 'Closed')}</span>` : ''}</span>
                    <span class="chat-thread-time">${socialEscape(formatChatListTime(item.lastMessageAt))}</span>
                </span>
                <span class="chat-thread-listing">${socialEscape(listing)} · ${socialEscape(ownerName)}</span>
                <span class="chat-thread-bottom">
                    <span class="chat-thread-preview">${socialEscape(preview)}</span>
                    ${unread}
                </span>
            </span>
        </button>`;
    }).join('');
}

async function readChatLiveStream(path, onEvent, signal) {
    const baseUrl = typeof getApiBaseUrl === 'function' ? getApiBaseUrl() : '';
    const res = await fetch(`${baseUrl}${path}`, {
        headers: {
            Authorization: `Bearer ${state.token}`,
            Accept: 'text/event-stream',
            lang: state.lang || 'ar',
        },
        signal,
    });
    if (!res.ok || !res.body) throw new Error(socialText('تعذّر فتح الاتصال المباشر', 'Could not open the live connection'));
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const chunks = buffer.split('\n\n');
        buffer = chunks.pop();
        chunks.forEach((chunk) => {
            const eventLine = chunk.split('\n').find((line) => line.startsWith('event:'));
            const dataLine = chunk.split('\n').filter((line) => line.startsWith('data:')).map((line) => line.slice(5).trim()).join('');
            if (!dataLine) return;
            onEvent(eventLine ? eventLine.slice(6).trim() : 'message', JSON.parse(dataLine));
        });
    }
}

function startDashboardInboxLive() {
    socialState.inboxLive?.abort();
    const controller = new AbortController();
    socialState.inboxLive = controller;
    readChatLiveStream('/api/v1/admin/conversations/live', (event, payload) => {
        if (event !== 'conversations' || !Array.isArray(payload.conversations)) return;
        if (!payload.conversations.length && socialState.conversations.length) return;
        socialState.conversations = payload.conversations;
        renderConversationList();
    }, controller.signal).catch(() => {});
}

function startDashboardThreadLive(id) {
    socialState.threadLive?.abort();
    const controller = new AbortController();
    socialState.threadLive = controller;
    readChatLiveStream(`/api/v1/admin/conversations/${id}/live`, (event, payload) => {
        if (String(socialState.activeConversationId) !== String(id)) return;
        if (event === 'messages' && Array.isArray(payload.messages)) {
            renderDashboardMessages(payload.messages);
        }
    }, controller.signal).catch(() => {});
}

function formatAlertTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return `${formatChatDay(value)} · ${formatChatClock(value)}`;
}

function renderChatAlertsBoard(alerts) {
    const board = document.getElementById('chat-alert-board');
    const stats = document.getElementById('chat-alert-stats');
    if (!board) return;
    const phones = alerts.filter((item) => (item.matches || []).some((word) => /\d{8,}/.test(String(word)))).length;
    const locked = alerts.filter((item) => item.conversationLocked).length;
    if (stats) {
        stats.innerHTML = `
            <div class="chat-alert-stat"><strong>${alerts.length}</strong><span>${socialText('محاولة مرفوضة', 'Blocked attempts')}</span></div>
            <div class="chat-alert-stat"><strong>${phones}</strong><span>${socialText('فيها رقم', 'With a phone number')}</span></div>
            <div class="chat-alert-stat"><strong>${locked}</strong><span>${socialText('شات اتقفل', 'Closed chats')}</span></div>`;
    }
    if (!alerts.length) {
        board.innerHTML = `<div class="chat-empty-state">
            <i class="fas fa-shield-halved"></i>
            <strong>${socialText('مفيش محاولات مرفوضة', 'No blocked attempts')}</strong>
            <span>${socialText('لو حد حاول يبعت رقم أو لينك هيظهر هنا', 'Phone numbers and links will show up here')}</span>
        </div>`;
        return;
    }
    board.innerHTML = alerts.map((alert) => {
        const words = (alert.matches || []).map((word) => `<span class="chat-alert-word">${socialEscape(word)}</span>`).join('');
        const action = alert.action === 'edit'
            ? socialText('أثناء التعديل', 'While editing')
            : socialText('أثناء الإرسال', 'While sending');
        const lockButton = isDashboardAdmin() && alert.conversationId
            ? `<button type="button" class="btn-secondary text-xs" onclick="lockDashboardConversation('${alert.conversationId}', ${alert.conversationLocked ? 'false' : 'true'})">${alert.conversationLocked ? socialText('افتح الشات', 'Open chat') : socialText('اقفل الشات', 'Close chat')}</button>`
            : '';
        return `<article class="chat-alert-card">
            <div class="chat-alert-card-top">
                <div class="chat-alert-people">
                    ${chatAvatarHtml(alert.sender, alert.sender?.name)}
                    <div>
                        <strong>${socialEscape(alert.sender?.name || socialText('مستخدم', 'User'))}</strong>
                        <span>${socialText('حاول يبعت لـ', 'tried to send to')} ${socialEscape(alert.recipient?.name || socialText('مستخدم', 'User'))}</span>
                    </div>
                </div>
                <div class="chat-alert-time">${socialEscape(formatAlertTime(alert.createdAt))}</div>
            </div>
            <div class="chat-alert-words">${words || `<span class="chat-alert-word">${socialEscape(alert.text || '')}</span>`}</div>
            <div class="chat-alert-quote">${socialEscape(alert.text || '')}</div>
            <div class="chat-alert-actions">
                <span class="text-[11px] text-slate-400">${socialEscape(alert.listingTitle || '')} · ${action}</span>
                ${alert.conversationId ? `<button type="button" class="gold-btn text-xs" onclick="openConversationFromAlerts('${alert.conversationId}')">${socialText('افتح المحادثة', 'Open conversation')}</button>` : ''}
                ${lockButton}
            </div>
        </article>`;
    }).join('');
}

async function loadChatAlertsTab() {
    const board = document.getElementById('chat-alert-board');
    if (board) board.innerHTML = `<div class="chat-empty-inline">${socialText('جاري تحميل الرسايل المرفوضة...', 'Loading blocked messages...')}</div>`;
    try {
        const res = await apiFetch('/api/v1/admin/conversations/alerts?limit=100');
        renderChatAlertsBoard(res.data?.alerts || []);
    } catch (err) {
        if (board) board.innerHTML = `<div class="chat-empty-inline">${socialEscape(err.message || socialText('تعذّر تحميل التنبيهات', 'Could not load alerts'))}</div>`;
    }
}

function openConversationFromAlerts(id) {
    socialState.pendingOpenId = id;
    if (typeof switchTab === 'function') switchTab('conversations');
    else openDashboardConversation(id);
}

async function loadConversationsTab() {
    const list = document.getElementById('chat-thread-list');
    if (list) list.innerHTML = `<div class="chat-empty-inline">${socialText('جاري تحميل المحادثات...', 'Loading conversations...')}</div>`;
    try {
        const res = await apiFetch('/api/v1/admin/conversations');
        socialState.conversations = res.data?.conversations || [];
        renderConversationList();
        startDashboardInboxLive();
        const openId = socialState.pendingOpenId || socialState.activeConversationId;
        socialState.pendingOpenId = null;
        if (openId) await openDashboardConversation(openId);
    } catch (err) {
        if (list) list.innerHTML = `<div class="chat-empty-inline">${socialEscape(err.message || socialText('تعذّر تحميل المحادثات', 'Could not load conversations'))}</div>`;
    }
}

function chatPreviewText(message) {
    if (!message) return '';
    if (message.deleted) return socialText('تم حذف الرسالة', 'Message deleted');
    if (message.text) return message.text;
    if (message.image) return socialText('صورة', 'Photo');
    return '';
}

function renderReplyBar() {
    const bar = document.getElementById('chat-reply-bar');
    const preview = document.getElementById('chat-reply-preview');
    if (!bar) return;
    if (!socialState.replyTo) {
        bar.classList.add('hidden');
        if (preview) preview.textContent = '';
        return;
    }
    bar.classList.remove('hidden');
    if (preview) preview.textContent = chatPreviewText(socialState.replyTo);
}

function cancelDashboardChatReply() {
    socialState.replyTo = null;
    renderReplyBar();
}

function startDashboardChatReply(messageId) {
    const box = document.getElementById('chat-thread-messages');
    const encoded = box?.dataset.messages;
    const messages = encoded ? JSON.parse(encoded) : [];
    socialState.replyTo = messages.find((item) => String(item.id) === String(messageId)) || { id: messageId };
    renderReplyBar();
    document.getElementById('chat-thread-input')?.focus();
}

function renderDashboardMessages(messages) {
    const box = document.getElementById('chat-thread-messages');
    if (!box) return;
    box.dataset.messages = JSON.stringify(messages || []);
    if (!messages.length) {
        box.innerHTML = `<div class="chat-empty-state">
            <i class="far fa-comment-dots"></i>
            <strong>${socialText('لا توجد رسائل بعد', 'No messages yet')}</strong>
            <span>${socialText('ابدأ المحادثة من تحت', 'Start the conversation below')}</span>
        </div>`;
        return;
    }
    let lastDay = '';
    let lastSender = '';
    box.innerHTML = messages.map((message) => {
        const senderId = String(message.sender?.id || '');
        const mine = Boolean(message.mine) || (socialState.activeOwnerId && senderId === String(socialState.activeOwnerId));
        const day = formatChatDay(message.createdAt);
        const dayBreak = day && day !== lastDay ? `<div class="chat-day"><span>${socialEscape(day)}</span></div>` : '';
        lastDay = day || lastDay;
        const senderKey = senderId || String(message.sender?.name || '');
        const continued = !dayBreak && senderKey && senderKey === lastSender;
        lastSender = senderKey;
        const deletedClass = message.deleted ? ' deleted' : '';
        const reply = message.replyTo
            ? `<div class="chat-reply-quote">${socialEscape(message.replyTo.sender?.name || '')}: ${socialEscape(chatPreviewText(message.replyTo))}</div>`
            : '';
        const image = !message.deleted && message.image
            ? `<img class="chat-bubble-image" src="${socialEscape(message.image)}" alt="">`
            : '';
        const body = message.deleted
            ? socialText('تم حذف هذه الرسالة', 'This message was deleted')
            : socialEscape(message.text || '');
        const edited = message.editedAt ? socialText('معدّلة', 'edited') : '';
        const reactions = (message.reactions || []).map((item) => (
            `<button type="button" class="chat-reaction-chip${item.me ? ' me' : ''}" onclick="reactDashboardChatMessage('${message.id}', '${item.emoji}')">${item.emoji} ${item.count}</button>`
        )).join('');
        const picker = message.deleted ? '' : CHAT_REACTIONS.map((emoji) => (
            `<button type="button" class="chat-action-btn" title="${emoji}" onclick="reactDashboardChatMessage('${message.id}', '${emoji}')">${emoji}</button>`
        )).join('');
        const actions = message.deleted ? '' : `
            <div class="chat-actions" onclick="event.stopPropagation()">
                <button type="button" class="chat-action-btn" title="${socialText('رد', 'Reply')}" onclick="startDashboardChatReply('${message.id}')"><i class="fas fa-reply"></i></button>
                ${message.canEdit ? `<button type="button" class="chat-action-btn" title="${socialText('تعديل', 'Edit')}" onclick="editDashboardChatMessage('${message.id}')"><i class="fas fa-pen"></i></button>` : ''}
                <button type="button" class="chat-action-btn" title="${socialText('مسح', 'Delete')}" onclick="deleteDashboardChatMessage('${message.id}', ${message.canDeleteEveryone ? 'true' : 'false'})"><i class="fas fa-trash"></i></button>
                ${picker}
            </div>`;
        const avatar = !mine && !continued ? chatAvatarHtml(message.sender, message.sender?.name, 'sm') : (!mine ? '<span class="chat-avatar sm" style="visibility:hidden"></span>' : '');
        return `${dayBreak}<div class="chat-row${mine ? ' mine' : ''}${continued ? ' continued' : ''}" onclick="this.classList.toggle('show-actions')">
            ${avatar}
            <div class="chat-bubble${mine ? ' mine' : ''}${deletedClass}">
                ${!mine && !continued ? `<div class="chat-bubble-name">${socialEscape(message.sender?.name || '')}</div>` : ''}
                ${reply}
                ${body ? `<div class="chat-bubble-text">${body}</div>` : ''}
                ${image}
                <div class="chat-bubble-meta">${edited ? `<span>${edited}</span>` : ''}<span>${socialEscape(formatChatClock(message.createdAt))}</span></div>
            </div>
            ${actions}
        </div>
        ${reactions ? `<div class="chat-reactions">${reactions}</div>` : ''}`;
    }).join('');
    box.scrollTop = box.scrollHeight;
}

async function refreshDashboardConversations() {
    const res = await apiFetch('/api/v1/admin/conversations');
    socialState.conversations = res.data?.conversations || [];
    renderConversationList();
}

function previewDashboardChatImage(input) {
    const box = document.getElementById('chat-attach-preview');
    if (!box) return;
    const file = input?.files?.[0];
    if (!file) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
    }
    box.classList.remove('hidden');
    box.innerHTML = `<div><strong>${socialText('صورة جاهزة للإرسال', 'Photo ready to send')}</strong><div><span>${socialEscape(file.name)}</span></div></div>
        <button type="button" class="chat-icon-btn" onclick="clearDashboardChatImage()" title="${socialText('إلغاء', 'Cancel')}"><i class="fas fa-times"></i></button>`;
}

function clearDashboardChatImage() {
    const input = document.getElementById('chat-thread-image');
    if (input) input.value = '';
    previewDashboardChatImage(input);
}

function renderChatLockState(conversation) {
    const banner = document.getElementById('chat-lock-banner');
    const form = document.getElementById('chat-thread-form');
    const locked = Boolean(conversation?.locked);
    if (banner) {
        banner.classList.toggle('hidden', !locked);
        banner.textContent = locked
            ? socialText('الشات ده مقفول. الطرفين مش هيقدروا يبعتوا رسايل.', 'This chat is closed. Both sides cannot send messages.')
            : '';
    }
    if (!form) return;
    if (locked && !isDashboardAdmin()) form.classList.add('hidden');
    else form.classList.remove('hidden');
}

function closeDashboardConversation() {
    socialState.activeConversationId = null;
    socialState.activeGuestId = null;
    socialState.activeOwnerId = null;
    socialState.activeConversation = null;
    document.getElementById('chat-lock-banner')?.classList.add('hidden');
    document.getElementById('chat-layout')?.classList.remove('thread-open');
    const head = document.getElementById('chat-thread-head');
    const box = document.getElementById('chat-thread-messages');
    const form = document.getElementById('chat-thread-form');
    if (head) head.innerHTML = `<div class="chat-head-empty">${socialText('اختَر محادثة لعرض الرسائل', 'Choose a conversation to view messages')}</div>`;
    if (box) {
        box.innerHTML = `<div class="chat-empty-state">
            <i class="far fa-comments"></i>
            <strong>${socialText('اختَر محادثة', 'Choose a conversation')}</strong>
            <span>${socialText('الرسائل هتظهر هنا زي أي شات', 'Messages will show up here like a real chat')}</span>
        </div>`;
    }
    form?.classList.add('hidden');
    renderConversationList();
}

async function openDashboardConversation(id) {
    socialState.activeConversationId = id;
    document.getElementById('chat-layout')?.classList.add('thread-open');
    renderConversationList();
    const head = document.getElementById('chat-thread-head');
    const box = document.getElementById('chat-thread-messages');
    const form = document.getElementById('chat-thread-form');
    if (!box) return;
    box.innerHTML = `<div class="chat-empty-inline">${socialText('جاري تحميل الرسائل...', 'Loading messages...')}</div>`;
    try {
        const [threadRes, messagesRes] = await Promise.all([
            apiFetch(`/api/v1/admin/conversations/${id}`),
            apiFetch(`/api/v1/admin/conversations/${id}/messages?limit=100`),
        ]);
        const conversation = threadRes.data?.conversation;
        const messages = messagesRes.data?.messages || [];
        socialState.activeGuestId = conversation?.guest?.id || null;
        socialState.activeOwnerId = conversation?.owner?.id || null;
        socialState.activeConversation = conversation || null;
        if (head) {
            const listing = conversation?.advertisement?.titleAr || conversation?.advertisement?.title || socialText('محادثة', 'Conversation');
            const guestName = conversation?.guest?.name || socialText('ضيف', 'Guest');
            const ownerName = conversation?.owner?.name || socialText('صاحب الإعلان', 'Owner');
            const adminActions = isDashboardAdmin() ? `
                <div class="chat-head-actions">
                    <button type="button" class="chat-head-btn ${conversation?.locked ? 'unlock' : 'lock'}" onclick="lockDashboardConversation('${id}', ${conversation?.locked ? 'false' : 'true'})">
                        ${conversation?.locked ? socialText('افتح الشات', 'Open chat') : socialText('اقفل الشات', 'Close chat')}
                    </button>
                    <button type="button" class="chat-head-btn delete" onclick="deleteDashboardConversation('${id}')">${socialText('امسح المحادثة', 'Delete conversation')}</button>
                </div>` : '';
            head.innerHTML = `
                <button type="button" class="chat-icon-btn chat-back-btn" onclick="closeDashboardConversation()" title="${socialText('رجوع للمحادثات', 'Back to conversations')}">
                    <i class="fas fa-arrow-right"></i>
                </button>
                <div class="chat-head-main">
                    ${chatAvatarHtml(conversation?.guest, guestName)}
                    <div>
                        <div class="chat-head-title">${socialEscape(guestName)} · ${socialEscape(ownerName)}</div>
                        <div class="chat-head-sub">${socialEscape(listing)}</div>
                    </div>
                </div>
                ${adminActions}`;
        }
        renderDashboardMessages(messages);
        renderChatLockState(conversation);
        renderReplyBar();
        startDashboardThreadLive(id);
        await apiFetch(`/api/v1/admin/conversations/${id}/read`, { method: 'PATCH' }).catch(() => {});
    } catch (err) {
        box.innerHTML = `<div class="chat-empty-inline">${socialEscape(err.message || socialText('تعذّر فتح المحادثة', 'Could not open conversation'))}</div>`;
    }
}

async function lockDashboardConversation(id, locked) {
    if (!id || !isDashboardAdmin()) return;
    const closing = locked !== false && locked !== 'false';
    if (closing && !window.confirm(socialText('تقفل الشات بين الطرفين؟ مش هيقدروا يبعتوا رسايل.', 'Close this chat? Both sides will not be able to send messages.'))) return;
    try {
        await apiFetch(`/api/v1/admin/conversations/${id}/lock`, {
            method: 'PATCH',
            body: JSON.stringify({ locked: closing }),
        });
        showToast(closing
            ? socialText('تم قفل الشات', 'Chat closed')
            : socialText('تم فتح الشات', 'Chat opened'), 'success');
        const current = socialState.conversations.find((item) => String(item.id) === String(id));
        if (current) current.locked = closing;
        renderConversationList();
        if (document.getElementById('view-conversations') && !document.getElementById('view-conversations').classList.contains('hidden') && String(socialState.activeConversationId) === String(id)) {
            await openDashboardConversation(id);
        }
        if (document.getElementById('view-chat-alerts') && !document.getElementById('view-chat-alerts').classList.contains('hidden')) {
            await loadChatAlertsTab();
        }
    } catch (err) {
        showToast(err.message || socialText('تعذّر تغيير حالة الشات', 'Could not change the chat'), 'error');
    }
}

async function deleteDashboardConversation(id) {
    if (!id || !isDashboardAdmin()) return;
    if (!window.confirm(socialText('تمسح المحادثة والرسائل نهائيًا؟', 'Delete this conversation and its messages permanently?'))) return;
    try {
        await apiFetch(`/api/v1/admin/conversations/${id}`, { method: 'DELETE' });
        socialState.conversations = socialState.conversations.filter((item) => String(item.id) !== String(id));
        if (String(socialState.activeConversationId) === String(id)) closeDashboardConversation();
        else renderConversationList();
        showToast(socialText('تم مسح المحادثة', 'Conversation deleted'), 'success');
    } catch (err) {
        showToast(err.message || socialText('تعذّر مسح المحادثة', 'Could not delete the conversation'), 'error');
    }
}

async function sendDashboardChatMessage(event) {
    event?.preventDefault();
    const input = document.getElementById('chat-thread-input');
    const imageInput = document.getElementById('chat-thread-image');
    const text = input?.value.trim();
    const file = imageInput?.files?.[0];
    if (!socialState.activeConversationId || (!text && !file)) return false;
    try {
        if (file) {
            const formData = new FormData();
            if (text) formData.append('text', text);
            if (socialState.replyTo?.id) formData.append('replyTo', socialState.replyTo.id);
            formData.append('image', file);
            await apiFetch(`/api/v1/admin/conversations/${socialState.activeConversationId}/messages`, {
                method: 'POST',
                body: formData,
            });
        } else {
            await apiFetch(`/api/v1/admin/conversations/${socialState.activeConversationId}/messages`, {
                method: 'POST',
                body: JSON.stringify({
                    text,
                    replyTo: socialState.replyTo?.id || undefined,
                }),
            });
        }
        if (input) input.value = '';
        clearDashboardChatImage();
        cancelDashboardChatReply();
        await openDashboardConversation(socialState.activeConversationId);
        await refreshDashboardConversations();
    } catch (err) {
        showToast(err.message || socialText('تعذّر إرسال الرسالة', 'Could not send message'), 'error');
        if (!document.getElementById('view-chat-alerts')?.classList.contains('hidden')) await loadChatAlertsTab();
    }
    return false;
}

async function reactDashboardChatMessage(messageId, emoji) {
    if (!socialState.activeConversationId || !messageId || !emoji) return;
    try {
        await apiFetch(`/api/v1/admin/conversations/${socialState.activeConversationId}/messages/${messageId}/reaction`, {
            method: 'PUT',
            body: JSON.stringify({ emoji }),
        });
        await openDashboardConversation(socialState.activeConversationId);
    } catch (err) {
        showToast(err.message || socialText('تعذّر إضافة الرياكت', 'Could not react'), 'error');
    }
}

async function editDashboardChatMessage(messageId) {
    if (!socialState.activeConversationId || !messageId) return;
    const box = document.getElementById('chat-thread-messages');
    const messages = box?.dataset.messages ? JSON.parse(box.dataset.messages) : [];
    const current = messages.find((item) => String(item.id) === String(messageId));
    const next = window.prompt(socialText('عدّل الرسالة', 'Edit message'), current?.text || '');
    if (next === null) return;
    try {
        await apiFetch(`/api/v1/admin/conversations/${socialState.activeConversationId}/messages/${messageId}`, {
            method: 'PATCH',
            body: JSON.stringify({ text: next }),
        });
        await openDashboardConversation(socialState.activeConversationId);
        await refreshDashboardConversations();
    } catch (err) {
        showToast(err.message || socialText('تعذّر تعديل الرسالة', 'Could not edit message'), 'error');
        if (!document.getElementById('view-chat-alerts')?.classList.contains('hidden')) await loadChatAlertsTab();
    }
}

async function deleteDashboardChatMessage(messageId, canDeleteEveryone) {
    if (!socialState.activeConversationId || !messageId) return;
    const everyone = canDeleteEveryone
        ? window.confirm(socialText('مسح الرسالة عند الطرفين؟', 'Delete this message for everyone?'))
        : window.confirm(socialText('مسح الرسالة من عندك فقط؟', 'Remove this message from your chat?'));
    if (!everyone && canDeleteEveryone) {
        const mineOnly = window.confirm(socialText('طب تمسحها من عندك فقط؟', 'Remove it from your chat only instead?'));
        if (!mineOnly) return;
    } else if (!everyone) {
        return;
    }
    const scope = canDeleteEveryone && everyone ? 'everyone' : 'me';
    try {
        await apiFetch(`/api/v1/admin/conversations/${socialState.activeConversationId}/messages/${messageId}?scope=${scope}`, {
            method: 'DELETE',
        });
        await openDashboardConversation(socialState.activeConversationId);
        await refreshDashboardConversations();
    } catch (err) {
        showToast(err.message || socialText('تعذّر مسح الرسالة', 'Could not delete message'), 'error');
    }
}

function listingMapPrice(ad) {
    const price = ad.pricing?.finalPrice ?? ad.price ?? 0;
    return `$${Number(price) || 0}`;
}

async function loadListingsMapTab() {
    const mapEl = document.getElementById('listings-search-map');
    const countEl = document.getElementById('listings-map-count');
    const unmappedEl = document.getElementById('listings-map-unmapped');
    if (!mapEl) return;

    try {
        await ensureLeaflet();
    } catch (err) {
        mapEl.innerHTML = `<div class="p-6 text-xs text-red-500">${socialText('تعذّر تحميل الخريطة', 'Could not load the map')}</div>`;
        return;
    }

    let ads = [];
    try {
        const res = await apiFetch('/api/v1/admin/advertisements?limit=all');
        ads = res.data?.advertisements || [];
    } catch (err) {
        showToast(err.message || socialText('تعذّر تحميل الإعلانات', 'Could not load listings'), 'error');
        return;
    }

    if (!socialState.map) {
        socialState.map = L.map('listings-search-map', {
            center: [27.041086, 33.891272],
            zoom: 12,
            scrollWheelZoom: true,
        });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 21,
            attribution: '&copy; Google Maps',
        }).addTo(socialState.map);
    }

    socialState.markers.forEach((marker) => socialState.map.removeLayer(marker));
    socialState.markers = [];

    const bounds = [];
    let unmapped = 0;
    ads.forEach((ad) => {
        const lat = Number(ad.latitude);
        const lng = Number(ad.longitude);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            unmapped += 1;
            return;
        }
        const marker = L.marker([lat, lng], {
            icon: L.divIcon({
                html: `<div class="listings-map-pin">${listingMapPrice(ad)}</div>`,
                className: '',
                iconSize: [56, 24],
                iconAnchor: [28, 24],
            }),
        }).addTo(socialState.map);
        const title = ad.titleAr || ad.title || '';
        marker.bindPopup(`<b>${socialEscape(title)}</b><br>${listingMapPrice(ad)}`);
        marker.on('click', () => {
            const id = ad.id || ad._id;
            if (id && typeof openAdWorkspace === 'function') openAdWorkspace(id);
        });
        socialState.markers.push(marker);
        bounds.push([lat, lng]);
    });

    if (countEl) countEl.textContent = String(bounds.length);
    if (unmappedEl) {
        unmappedEl.textContent = unmapped
            ? socialText(`${unmapped} إعلان بدون إحداثيات ولن يظهر على الخريطة`, `${unmapped} listings have no coordinates and are hidden from the map`)
            : '';
    }

    setTimeout(() => {
        socialState.map.invalidateSize();
        if (bounds.length) socialState.map.fitBounds(bounds, { padding: 40 });
    }, 80);
}

window.loadReviewsTab = loadReviewsTab;
window.approveDashboardReview = approveDashboardReview;
window.rejectDashboardReview = rejectDashboardReview;
window.deleteDashboardReview = deleteDashboardReview;
window.loadConversationsTab = loadConversationsTab;
window.loadChatAlertsTab = loadChatAlertsTab;
window.openConversationFromAlerts = openConversationFromAlerts;
window.lockDashboardConversation = lockDashboardConversation;
window.deleteDashboardConversation = deleteDashboardConversation;
window.setDashboardChatFilter = setDashboardChatFilter;
window.openDashboardConversation = openDashboardConversation;
window.sendDashboardChatMessage = sendDashboardChatMessage;
window.startDashboardChatReply = startDashboardChatReply;
window.cancelDashboardChatReply = cancelDashboardChatReply;
window.reactDashboardChatMessage = reactDashboardChatMessage;
window.editDashboardChatMessage = editDashboardChatMessage;
window.deleteDashboardChatMessage = deleteDashboardChatMessage;
window.loadListingsMapTab = loadListingsMapTab;
