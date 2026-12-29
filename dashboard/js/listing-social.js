/* Reviews, guest-owner chat, and listings map for the dashboard. */

const socialState = {
    reviews: [],
    conversations: [],
    activeConversationId: null,
    map: null,
    markers: [],
};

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

function renderConversationList() {
    const list = document.getElementById('chat-thread-list');
    if (!list) return;
    if (!socialState.conversations.length) {
        list.innerHTML = `<div class="text-xs text-slate-400 p-4">${socialText('لا توجد محادثات بعد', 'No conversations yet')}</div>`;
        return;
    }
    list.innerHTML = socialState.conversations.map((item) => {
        const title = item.advertisement?.titleAr || item.advertisement?.title || socialText('إعلان', 'Listing');
        const people = [item.guest?.name, item.owner?.name].filter(Boolean).join(' · ');
        const unread = item.unread ? `<span class="ms-1 text-[10px] font-bold text-[#2D4F2E]">${item.unread}</span>` : '';
        const active = String(item.id) === String(socialState.activeConversationId) ? ' active' : '';
        return `<button type="button" class="chat-thread-item${active}" onclick="openDashboardConversation('${item.id}')">
            <div class="text-xs font-bold text-slate-800">${socialEscape(title)}${unread}</div>
            <div class="text-[11px] text-slate-500 mt-1">${socialEscape(people)}</div>
            <div class="text-[11px] text-slate-400 mt-1 truncate">${socialEscape(item.lastMessage || socialText('لا توجد رسائل', 'No messages'))}</div>
        </button>`;
    }).join('');
}

async function loadConversationsTab() {
    const list = document.getElementById('chat-thread-list');
    if (list) list.innerHTML = `<div class="text-xs text-slate-400 p-4">${socialText('جاري تحميل المحادثات...', 'Loading conversations...')}</div>`;
    try {
        const res = await apiFetch('/api/v1/admin/conversations');
        socialState.conversations = res.data?.conversations || [];
        renderConversationList();
        if (socialState.activeConversationId) {
            await openDashboardConversation(socialState.activeConversationId);
        }
    } catch (err) {
        if (list) list.innerHTML = `<div class="text-xs text-red-500 p-4">${socialEscape(err.message || socialText('تعذّر تحميل المحادثات', 'Could not load conversations'))}</div>`;
    }
}

async function openDashboardConversation(id) {
    socialState.activeConversationId = id;
    renderConversationList();
    const head = document.getElementById('chat-thread-head');
    const box = document.getElementById('chat-thread-messages');
    const form = document.getElementById('chat-thread-form');
    if (!box) return;
    box.innerHTML = `<div class="text-xs text-slate-400">${socialText('جاري تحميل الرسائل...', 'Loading messages...')}</div>`;
    try {
        const [threadRes, messagesRes] = await Promise.all([
            apiFetch(`/api/v1/admin/conversations/${id}`),
            apiFetch(`/api/v1/admin/conversations/${id}/messages?limit=100`),
        ]);
        const conversation = threadRes.data?.conversation;
        const messages = messagesRes.data?.messages || [];
        if (head) {
            const title = conversation?.advertisement?.titleAr || conversation?.advertisement?.title || '';
            const people = [conversation?.guest?.name, conversation?.owner?.name].filter(Boolean).join(' · ');
            head.textContent = [title, people].filter(Boolean).join(' — ') || socialText('محادثة', 'Conversation');
        }
        const myId = state.user?.id || state.user?._id;
        box.innerHTML = messages.length
            ? messages.map((message) => {
                const mine = String(message.sender?.id) === String(myId);
                return `<div class="chat-bubble${mine ? ' mine' : ''}">
                    <div class="text-[10px] text-slate-400 mb-1">${socialEscape(message.sender?.name || '')}</div>
                    <div>${socialEscape(message.text)}</div>
                </div>`;
            }).join('')
            : `<div class="text-xs text-slate-400">${socialText('لا توجد رسائل في هذه المحادثة', 'No messages in this conversation')}</div>`;
        box.scrollTop = box.scrollHeight;
        form?.classList.remove('hidden');
        await apiFetch(`/api/v1/admin/conversations/${id}/read`, { method: 'PATCH' }).catch(() => {});
    } catch (err) {
        box.innerHTML = `<div class="text-xs text-red-500">${socialEscape(err.message || socialText('تعذّر فتح المحادثة', 'Could not open conversation'))}</div>`;
    }
}

async function sendDashboardChatMessage(event) {
    event?.preventDefault();
    const input = document.getElementById('chat-thread-input');
    const text = input?.value.trim();
    if (!socialState.activeConversationId || !text) return false;
    try {
        await apiFetch(`/api/v1/admin/conversations/${socialState.activeConversationId}/messages`, {
            method: 'POST',
            body: JSON.stringify({ text }),
        });
        if (input) input.value = '';
        await openDashboardConversation(socialState.activeConversationId);
        const res = await apiFetch('/api/v1/admin/conversations');
        socialState.conversations = res.data?.conversations || [];
        renderConversationList();
    } catch (err) {
        showToast(err.message || socialText('تعذّر إرسال الرسالة', 'Could not send message'), 'error');
    }
    return false;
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
window.openDashboardConversation = openDashboardConversation;
window.sendDashboardChatMessage = sendDashboardChatMessage;
window.loadListingsMapTab = loadListingsMapTab;
