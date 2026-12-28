/* Listing spaces, amenity details, and hotel-room amenity helpers. */

const SPACE_TYPE_OPTIONS = [
    { value: 'bedroom', ar: 'غرفة نوم', en: 'Bedroom', icon: 'fa-bed' },
    { value: 'bathroom', ar: 'حمام', en: 'Bathroom', icon: 'fa-bath' },
    { value: 'kitchen', ar: 'مطبخ', en: 'Kitchen', icon: 'fa-utensils' },
    { value: 'living', ar: 'صالة', en: 'Living room', icon: 'fa-couch' },
    { value: 'balcony', ar: 'شرفة', en: 'Balcony', icon: 'fa-building' },
    { value: 'pool', ar: 'حمام سباحة', en: 'Pool', icon: 'fa-person-swimming' },
    { value: 'view', ar: 'الإطلالة', en: 'View', icon: 'fa-water' },
    { value: 'dining', ar: 'سفرة', en: 'Dining', icon: 'fa-utensils' },
    { value: 'garden', ar: 'حديقة', en: 'Garden', icon: 'fa-leaf' },
    { value: 'other', ar: 'مساحة أخرى', en: 'Other space', icon: 'fa-image' },
];

const ROOM_AMENITY_CHIPS = [
    { key: 'wifi', ar: 'واي فاي', en: 'Wi-Fi' },
    { key: 'tv', ar: 'شاشة تلفزيون', en: 'Smart TV' },
    { key: 'ac', ar: 'تكييف', en: 'Air conditioning' },
    { key: 'minibar', ar: 'ميني بار', en: 'Minibar' },
    { key: 'balcony', ar: 'شرفة', en: 'Balcony' },
    { key: 'seaview', ar: 'إطلالة بحرية', en: 'Sea view' },
    { key: 'kitchen', ar: 'مطبخ', en: 'Kitchen' },
    { key: 'coffee', ar: 'ماكينة قهوة', en: 'Coffee machine' },
    { key: 'safe', ar: 'صندوق أمانات', en: 'Safe' },
    { key: 'roomservice', ar: 'خدمة الغرف', en: 'Room service' },
];

const listingSpacesState = {
    spaces: [],
    files: {},
};

const hotelRoomMediaState = {
    images: [],
    bathroomImages: [],
    kitchenImages: [],
};

function listingSpacesLang() {
    return (typeof state !== 'undefined' && state.lang === 'en') ? 'en' : 'ar';
}

function updateListingSpacesCopy(ad) {
    const usesRooms = typeof listingUsesRooms === 'function' ? listingUsesRooms(ad) : Boolean(ad?.hasRooms || ad?.isHotel);
    const title = document.getElementById('listing-spaces-title');
    const subtitle = document.getElementById('listing-spaces-subtitle');
    if (title) {
        title.textContent = usesRooms
            ? (listingSpacesLang() === 'en' ? 'Hotel facilities and services' : 'مرافق الفندق والخدمات')
            : (listingSpacesLang() === 'en' ? 'Unit spaces and services' : 'مساحات الوحدة والخدمات');
    }
    if (subtitle) {
        subtitle.textContent = usesRooms
            ? (listingSpacesLang() === 'en'
                ? 'Add photos for hotel facilities. Room photos, bathrooms, and Wi-Fi live in the Rooms tab.'
                : 'أضف صور مرافق الفندق. صور الغرف والحمام والواي فاي موجودة في تاب الغرف.')
            : (listingSpacesLang() === 'en'
                ? 'Each bedroom, bathroom, and kitchen has its own photos. If Wi-Fi is available, save the network name and password.'
                : 'كل غرفة وحمام ومطبخ له صوره. لو الواي فاي متاح، احفظ اسم الشبكة وكلمة المرور للضيف بعد تأكيد الحجز.');
    }
    const saveLabel = document.getElementById('listing-spaces-save-label');
    if (saveLabel) {
        saveLabel.textContent = usesRooms
            ? (listingSpacesLang() === 'en' ? 'Save facilities' : 'حفظ المرافق')
            : (listingSpacesLang() === 'en' ? 'Save spaces' : 'حفظ المساحات');
    }
}

function spaceTypeLabel(type) {
    const item = SPACE_TYPE_OPTIONS.find((entry) => entry.value === type) || SPACE_TYPE_OPTIONS[SPACE_TYPE_OPTIONS.length - 1];
    return listingSpacesLang() === 'en' ? item.en : item.ar;
}

function relativeUploadPath(img) {
    const raw = String(img || '').trim();
    if (!raw) return '';
    const match = raw.match(/\/uploads\/(.+)$/);
    return match ? match[1] : raw.replace(/^\/+/, '');
}

function spaceImageSrc(img) {
    if (img && typeof img === 'object') img = img.url || img.src || img.path || img.image || '';
    if (typeof roomImageSrc === 'function') return roomImageSrc(img);
    if (!img) return 'images/kuba-logo.jpeg';
    if (String(img).startsWith('http')) return img;
    return '/uploads/' + String(img).replace(/^\/+/, '');
}

function amenityListFromAd(ad) {
    const attrs = ad?.attributes || {};
    const raw = attrs.amenities || attrs.services || [];
    return Array.isArray(raw) ? raw.map((item) => String(item || '')) : [];
}

function listingHasWifi(ad) {
    if (ad?.amenityDetails?.wifi?.enabled) return true;
    return amenityListFromAd(ad).some((item) => /واي\s*فاي|wifi|wi-?fi/i.test(item));
}

function listingHasKitchen(ad) {
    if (ad?.amenityDetails?.kitchen?.enabled) return true;
    return amenityListFromAd(ad).some((item) => /مطبخ|kitchen/i.test(item));
}

function listingHasParking(ad) {
    if (ad?.amenityDetails?.parking?.enabled) return true;
    return amenityListFromAd(ad).some((item) => /موقف|باركنج|parking/i.test(item));
}

function suggestedSpacesFromAd(ad) {
    const attrs = ad?.attributes || {};
    const spaces = [];
    const bedrooms = Math.max(0, Number(attrs.bedrooms) || 0);
    const bathrooms = Math.max(0, Number(attrs.bathrooms) || 0);
    const type = String(ad?.unitType?.slug || ad?.type || '');

    for (let i = 1; i <= bedrooms; i += 1) {
        spaces.push(makeSpace('bedroom', i, bedrooms > 1 ? `Bedroom ${i}` : 'Bedroom', bedrooms > 1 ? `غرفة نوم ${i}` : 'غرفة نوم'));
    }
    for (let i = 1; i <= bathrooms; i += 1) {
        spaces.push(makeSpace('bathroom', i, bathrooms > 1 ? `Bathroom ${i}` : 'Bathroom', bathrooms > 1 ? `حمام ${i}` : 'حمام'));
    }
    if (listingHasKitchen(ad) || ['chalet', 'apartment', 'villa'].includes(type)) {
        spaces.push(makeSpace('kitchen', 1, 'Kitchen', 'المطبخ'));
    }
    if (['chalet', 'apartment', 'villa'].includes(type)) {
        spaces.push(makeSpace('living', 1, 'Living room', 'الصالة'));
    }
    if (attrs.has_pool === true || attrs.has_pool === 'true') {
        spaces.push(makeSpace('pool', 1, 'Pool', 'حمام السباحة'));
    }
    if (attrs.sea_view === true || attrs.sea_view === 'true') {
        spaces.push(makeSpace('view', 1, 'View', 'الإطلالة'));
    }
    return spaces;
}

function makeSpace(type, index, title, titleAr) {
    return {
        key: `${type}-${index}`,
        type,
        title,
        titleAr,
        description: '',
        descriptionAr: '',
        images: [],
        private: true,
        kitchenType: type === 'kitchen' ? 'full' : '',
    };
}

function normalizeLoadedSpace(space, index) {
    const type = SPACE_TYPE_OPTIONS.some((item) => item.value === space?.type) ? space.type : 'other';
    return {
        key: space.key || `${type}-${index + 1}`,
        type,
        title: space.titleEn || space.title || '',
        titleAr: space.titleAr || '',
        description: space.descriptionEn || space.description || '',
        descriptionAr: space.descriptionAr || '',
        images: Array.isArray(space.images) ? space.images.filter(Boolean).slice() : (space.image ? [space.image] : []),
        private: space.private !== false,
        kitchenType: space.kitchenType || '',
    };
}

function toggleListingWifiFields() {
    document.getElementById('listing-wifi-fields')?.classList.toggle('hidden', !document.getElementById('listing-wifi-enabled')?.checked);
}

function toggleListingParkingFields() {
    document.getElementById('listing-parking-fields')?.classList.toggle('hidden', !document.getElementById('listing-parking-enabled')?.checked);
}

function toggleListingKitchenFields() {
    document.getElementById('listing-kitchen-fields')?.classList.toggle('hidden', !document.getElementById('listing-kitchen-enabled')?.checked);
}

function fillListingAmenityDetails(ad) {
    const details = ad?.amenityDetails || {};
    const wifiOn = Boolean(details.wifi?.enabled) || listingHasWifi(ad);
    const parkingOn = Boolean(details.parking?.enabled) || listingHasParking(ad);
    const kitchenOn = Boolean(details.kitchen?.enabled) || listingHasKitchen(ad);

    const wifiCheck = document.getElementById('listing-wifi-enabled');
    const parkingCheck = document.getElementById('listing-parking-enabled');
    const kitchenCheck = document.getElementById('listing-kitchen-enabled');
    if (wifiCheck) wifiCheck.checked = wifiOn;
    if (parkingCheck) parkingCheck.checked = parkingOn;
    if (kitchenCheck) kitchenCheck.checked = kitchenOn;

    const setVal = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.value = value || '';
    };
    setVal('listing-wifi-ssid', details.wifi?.networkName);
    setVal('listing-wifi-password', details.wifi?.password);
    setVal('listing-wifi-speed', details.wifi?.speed);
    setVal('listing-parking-spots', details.parking?.spots || '');
    setVal('listing-parking-notes', details.parking?.notesEn || details.parking?.notes);
    setVal('listing-parking-notes-ar', details.parking?.notesAr);
    const kitchenType = document.getElementById('listing-kitchen-type');
    if (kitchenType) kitchenType.value = details.kitchen?.type || 'full';

    toggleListingWifiFields();
    toggleListingParkingFields();
    toggleListingKitchenFields();
}

function readListingAmenityDetails() {
    const wifiEnabled = Boolean(document.getElementById('listing-wifi-enabled')?.checked);
    const parkingEnabled = Boolean(document.getElementById('listing-parking-enabled')?.checked);
    const kitchenEnabled = Boolean(document.getElementById('listing-kitchen-enabled')?.checked);
    return {
        wifi: {
            enabled: wifiEnabled,
            networkName: document.getElementById('listing-wifi-ssid')?.value.trim() || '',
            password: document.getElementById('listing-wifi-password')?.value || '',
            speed: document.getElementById('listing-wifi-speed')?.value.trim() || '',
        },
        parking: {
            enabled: parkingEnabled,
            spots: Number(document.getElementById('listing-parking-spots')?.value || 0) || 0,
            notes: document.getElementById('listing-parking-notes')?.value.trim() || '',
            notesAr: document.getElementById('listing-parking-notes-ar')?.value.trim() || '',
        },
        kitchen: {
            enabled: kitchenEnabled,
            type: kitchenEnabled ? (document.getElementById('listing-kitchen-type')?.value || 'full') : 'none',
        },
    };
}

function updateListingSpacesCompleteness() {
    const total = listingSpacesState.spaces.length;
    const withPhotos = listingSpacesState.spaces.filter((space) => {
        const pending = listingSpacesState.files[space.key] || [];
        return (space.images && space.images.length) || pending.length;
    }).length;
    const label = document.getElementById('listing-spaces-completeness');
    const bar = document.getElementById('listing-spaces-progress-bar');
    if (label) {
        label.textContent = total
            ? (listingSpacesLang() === 'en' ? `${withPhotos} of ${total} spaces have photos` : `${withPhotos} من ${total} مساحات عليها صور`)
            : (listingSpacesLang() === 'en' ? 'Add the spaces first' : 'أضف المساحات أولاً');
    }
    if (bar) bar.style.width = total ? `${Math.round((withPhotos / total) * 100)}%` : '0%';
}

function renderListingSpaces() {
    const list = document.getElementById('listing-spaces-list');
    if (!list) return;
    if (!listingSpacesState.spaces.length) {
        list.innerHTML = `<div class="listing-empty">${listingSpacesLang() === 'en' ? 'No spaces yet. Generate them from the specs or add a space.' : 'لا توجد مساحات بعد. ولّدها من المواصفات أو أضف مساحة.'}</div>`;
        updateListingSpacesCompleteness();
        return;
    }

    list.innerHTML = listingSpacesState.spaces.map((space, index) => {
        const pending = listingSpacesState.files[space.key] || [];
        const thumbs = [
            ...(space.images || []).map((img, imgIndex) => `
                <div class="listing-space-thumb">
                    <img src="${spaceImageSrc(img)}" alt="" onerror="this.src='images/kuba-logo.jpeg'">
                    <button type="button" onclick="removeListingSpaceImage('${space.key}', ${imgIndex})" title="حذف">&times;</button>
                </div>
            `),
            ...pending.map((file, fileIndex) => `
                <div class="listing-space-thumb is-pending">
                    <img src="${URL.createObjectURL(file)}" alt="">
                    <button type="button" onclick="removeListingSpacePending('${space.key}', ${fileIndex})" title="حذف">&times;</button>
                </div>
            `),
        ].join('');

        return `
            <article class="listing-space-card" data-space-key="${space.key}">
                <div class="listing-space-card-head">
                    <strong><i class="fas ${SPACE_TYPE_OPTIONS.find((item) => item.value === space.type)?.icon || 'fa-image'}"></i> ${spaceTypeLabel(space.type)}</strong>
                    <button type="button" class="text-slate-400 hover:text-red-600" onclick="removeListingSpace(${index})" title="حذف المساحة"><i class="fas fa-trash-alt"></i></button>
                </div>
                <div class="kuba-form-grid kuba-form-grid-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">النوع</label>
                        <select class="form-select text-xs" onchange="updateListingSpaceField(${index}, 'type', this.value)">
                            ${SPACE_TYPE_OPTIONS.map((item) => `<option value="${item.value}" ${item.value === space.type ? 'selected' : ''}>${listingSpacesLang() === 'en' ? item.en : item.ar}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">الاسم EN</label>
                        <input class="form-input text-xs" dir="ltr" value="${escapeAttr(space.title)}" oninput="updateListingSpaceField(${index}, 'title', this.value)">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">الاسم عربي</label>
                        <input class="form-input text-xs" value="${escapeAttr(space.titleAr)}" oninput="updateListingSpaceField(${index}, 'titleAr', this.value)">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">ملاحظة</label>
                        <input class="form-input text-xs" value="${escapeAttr(space.titleAr ? space.descriptionAr : space.description)}" oninput="updateListingSpaceField(${index}, listingSpacesLang() === 'en' ? 'description' : 'descriptionAr', this.value)">
                    </div>
                </div>
                ${space.type === 'bathroom' ? `
                    <label class="listing-amenity-toggle">
                        <input type="checkbox" ${space.private !== false ? 'checked' : ''} onchange="updateListingSpaceField(${index}, 'private', this.checked)">
                        <span>حمام خاص داخل الوحدة</span>
                    </label>
                ` : ''}
                ${space.type === 'kitchen' ? `
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">نوع المطبخ</label>
                        <select class="form-select text-xs" onchange="updateListingSpaceField(${index}, 'kitchenType', this.value)">
                            <option value="full" ${space.kitchenType === 'full' ? 'selected' : ''}>مطبخ متكامل</option>
                            <option value="kitchenette" ${space.kitchenType === 'kitchenette' ? 'selected' : ''}>مطبخ صغير</option>
                            <option value="open" ${space.kitchenType === 'open' ? 'selected' : ''}>مطبخ مفتوح</option>
                        </select>
                    </div>
                ` : ''}
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">صور ${spaceTypeLabel(space.type)} (حتى 4)</label>
                    <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple class="form-input text-xs p-2" onchange="queueListingSpaceFiles('${space.key}', this)">
                    <div class="listing-space-thumbs">${thumbs || '<span class="text-[11px] text-amber-700">الصور هنا بتفرق جداً في قرار الحجز</span>'}</div>
                </div>
            </article>
        `;
    }).join('');
    updateListingSpacesCompleteness();
}

function escapeAttr(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;');
}

function updateListingSpaceField(index, field, value) {
    if (!listingSpacesState.spaces[index]) return;
    listingSpacesState.spaces[index][field] = value;
    if (field === 'type') renderListingSpaces();
}

function addListingSpace() {
    const nextIndex = listingSpacesState.spaces.length + 1;
    listingSpacesState.spaces.push(makeSpace('other', nextIndex, `Space ${nextIndex}`, `مساحة ${nextIndex}`));
    renderListingSpaces();
}

function removeListingSpace(index) {
    const space = listingSpacesState.spaces[index];
    if (!space) return;
    delete listingSpacesState.files[space.key];
    listingSpacesState.spaces.splice(index, 1);
    renderListingSpaces();
}

function removeListingSpaceImage(key, imgIndex) {
    const space = listingSpacesState.spaces.find((item) => item.key === key);
    if (!space) return;
    space.images.splice(imgIndex, 1);
    renderListingSpaces();
}

function removeListingSpacePending(key, fileIndex) {
    const files = listingSpacesState.files[key] || [];
    files.splice(fileIndex, 1);
    listingSpacesState.files[key] = files;
    renderListingSpaces();
}

function queueListingSpaceFiles(key, input) {
    const space = listingSpacesState.spaces.find((item) => item.key === key);
    if (!space) return;
    const incoming = Array.from(input?.files || []);
    const current = [...(space.images || []), ...(listingSpacesState.files[key] || [])];
    const roomLeft = Math.max(0, 4 - current.length);
    if (incoming.length > roomLeft) {
        showToast(listingSpacesLang() === 'en' ? 'Each space can have up to 4 photos' : 'كل مساحة تقبل حتى 4 صور', 'warning');
    }
    listingSpacesState.files[key] = [...(listingSpacesState.files[key] || []), ...incoming.slice(0, roomLeft)];
    if (input) input.value = '';
    renderListingSpaces();
}

function generateListingSpacesFromSpecs() {
    const ad = typeof getActiveOwnerAd === 'function' ? getActiveOwnerAd() : null;
    if (!ad) {
        showToast('لا يوجد إعلان محدد', 'error');
        return;
    }
    const suggested = suggestedSpacesFromAd(ad);
    if (!suggested.length) {
        showToast(listingSpacesLang() === 'en' ? 'Fill bedrooms, bathrooms, or amenities first' : 'املأ عدد الغرف والحمامات أو الخدمات أولاً', 'warning');
        return;
    }
    const existingKeys = new Set(listingSpacesState.spaces.map((space) => space.key));
    suggested.forEach((space) => {
        if (!existingKeys.has(space.key)) listingSpacesState.spaces.push(space);
    });
    renderListingSpaces();
}

async function loadListingSpacesTab() {
    const ad = typeof getActiveOwnerAd === 'function' ? getActiveOwnerAd() : null;
    const list = document.getElementById('listing-spaces-list');
    if (!ad) {
        if (list) list.innerHTML = '<div class="listing-empty">لا يوجد إعلان محدد</div>';
        return;
    }
    const adId = ad.id || ad._id;
    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}`);
        const fresh = res.data?.advertisement || res.data || ad;
        listingSpacesState.spaces = (fresh.spaces || []).map(normalizeLoadedSpace);
        listingSpacesState.files = {};
        if (!listingSpacesState.spaces.length) {
            listingSpacesState.spaces = suggestedSpacesFromAd(fresh);
        } else {
            const existingKeys = new Set(listingSpacesState.spaces.map((space) => space.key));
            suggestedSpacesFromAd(fresh).forEach((space) => {
                if (!existingKeys.has(space.key) && ['bedroom', 'bathroom', 'kitchen'].includes(space.type)) {
                    listingSpacesState.spaces.push(space);
                }
            });
        }
        fillListingAmenityDetails(fresh);
        updateListingSpacesCopy(fresh);
        renderListingSpaces();
        if (typeof state !== 'undefined') {
            const idx = (state.ownerAds || []).findIndex((item) => (item.id || item._id) === adId);
            if (idx !== -1) state.ownerAds[idx] = { ...state.ownerAds[idx], ...fresh };
        }
    } catch (err) {
        if (list) list.innerHTML = `<div class="listing-empty text-red-500">${err.message || 'تعذر تحميل المساحات'}</div>`;
    }
}

async function saveListingSpaces() {
    const ad = typeof getActiveOwnerAd === 'function' ? getActiveOwnerAd() : null;
    if (!ad) {
        showToast('لا يوجد إعلان محدد للحفظ', 'error');
        return;
    }
    const details = readListingAmenityDetails();
    if (details.wifi.enabled && (!details.wifi.networkName || !details.wifi.password)) {
        showToast(listingSpacesLang() === 'en' ? 'Enter the Wi-Fi name and password' : 'اكتب اسم شبكة الواي فاي وكلمة المرور', 'error');
        return;
    }

    const payload = new FormData();
    payload.append('spaces', JSON.stringify(listingSpacesState.spaces.map((space) => ({
        ...space,
        images: (space.images || []).map((img) => relativeUploadPath(img)).filter(Boolean),
    }))));
    payload.append('amenityDetails', JSON.stringify(details));

    const map = [];
    listingSpacesState.spaces.forEach((space) => {
        const files = listingSpacesState.files[space.key] || [];
        if (!files.length) return;
        map.push({ key: space.key, count: files.length });
        files.forEach((file) => payload.append('spaceImages', file));
    });
    payload.append('spaceImageMap', JSON.stringify(map));

    const missingPhotos = listingSpacesState.spaces.filter((space) => {
        const pending = listingSpacesState.files[space.key] || [];
        return !(space.images && space.images.length) && !pending.length;
    });
    if (missingPhotos.length) {
        showToast(
            listingSpacesLang() === 'en'
                ? `${missingPhotos.length} spaces still need photos`
                : `${missingPhotos.length} مساحات لسه من غير صور`,
            'warning'
        );
    }

    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${ad.id || ad._id}`, {
            method: 'PATCH',
            body: payload,
        });
        showToast(listingSpacesLang() === 'en' ? 'Spaces and services saved' : 'تم حفظ المساحات والخدمات', 'success');
        const updated = res.data?.advertisement || res.data;
        if (updated && typeof state !== 'undefined') {
            const idx = (state.ownerAds || []).findIndex((item) => (item.id || item._id) === (ad.id || ad._id));
            if (idx !== -1) state.ownerAds[idx] = { ...state.ownerAds[idx], ...updated };
        }
        await loadListingSpacesTab();
    } catch (err) {
        // apiFetch shows the error
    }
}

function renderHotelRoomAmenityChips() {
    const wrap = document.getElementById('hroom-amenity-chips');
    if (!wrap || wrap.dataset.ready === '1') return;
    wrap.innerHTML = ROOM_AMENITY_CHIPS.map((chip) => `
        <label class="listing-amenity-toggle">
            <input type="checkbox" data-room-amenity="${chip.key}" onchange="onHotelRoomAmenityChange()">
            <span>${listingSpacesLang() === 'en' ? chip.en : chip.ar}</span>
        </label>
    `).join('');
    wrap.dataset.ready = '1';
}

function selectedHotelRoomAmenities() {
    const selected = Array.from(document.querySelectorAll('#hroom-amenity-chips [data-room-amenity]:checked'))
        .map((el) => ROOM_AMENITY_CHIPS.find((chip) => chip.key === el.getAttribute('data-room-amenity')))
        .filter(Boolean);
    return {
        amenities: selected.map((chip) => chip.en),
        amenitiesAr: selected.map((chip) => chip.ar),
        wifi: selected.some((chip) => chip.key === 'wifi'),
        kitchen: selected.some((chip) => chip.key === 'kitchen'),
    };
}

function onHotelRoomAmenityChange() {
    const selected = selectedHotelRoomAmenities();
    document.getElementById('hroom-wifi-fields')?.classList.toggle('hidden', !selected.wifi);
    document.getElementById('hroom-kitchen-photos-wrap')?.classList.toggle('hidden', !selected.kitchen);
}

function hotelRoomKeptImages(kind) {
    if (kind === 'kitchen') return hotelRoomMediaState.kitchenImages;
    if (kind === 'bathroom') return hotelRoomMediaState.bathroomImages;
    return hotelRoomMediaState.images;
}

function hotelRoomPendingInput(kind) {
    if (kind === 'kitchen') return document.getElementById('hroom-kitchen-images');
    if (kind === 'bathroom') return document.getElementById('hroom-bathroom-images');
    return document.getElementById('hroom-images');
}

function hotelRoomPreviewEl(kind) {
    if (kind === 'kitchen') return document.getElementById('hroom-kitchen-preview');
    if (kind === 'bathroom') return document.getElementById('hroom-bathroom-preview');
    return document.getElementById('hroom-images-preview');
}

function hotelRoomPhotoLimit(kind) {
    return kind === 'room' ? 6 : 4;
}

function resetHotelRoomMediaState() {
    hotelRoomMediaState.images = [];
    hotelRoomMediaState.bathroomImages = [];
    hotelRoomMediaState.kitchenImages = [];
    ['room', 'bathroom', 'kitchen'].forEach((kind) => {
        const input = hotelRoomPendingInput(kind);
        if (input) input.value = '';
        const preview = hotelRoomPreviewEl(kind);
        if (preview) preview.innerHTML = '';
    });
}

function fillHotelRoomMediaFromRoom(room) {
    const bathroom = (room?.spaces || []).find((space) => space.type === 'bathroom');
    const kitchen = (room?.spaces || []).find((space) => space.type === 'kitchen');
    hotelRoomMediaState.images = [...(Array.isArray(room?.images) && room.images.length ? room.images : (room?.image ? [room.image] : []))];
    hotelRoomMediaState.bathroomImages = [...(bathroom?.images || [])];
    hotelRoomMediaState.kitchenImages = [...(kitchen?.images || [])];
    ['room', 'bathroom', 'kitchen'].forEach((kind) => {
        const input = hotelRoomPendingInput(kind);
        if (input) input.value = '';
    });
    renderHotelRoomMediaPreviews();
}

function renderHotelRoomPhotoThumbs(kind) {
    const preview = hotelRoomPreviewEl(kind);
    if (!preview) return;
    const kept = hotelRoomKeptImages(kind);
    const pending = Array.from(hotelRoomPendingInput(kind)?.files || []);
    const thumbs = [
        ...kept.map((img, index) => `
            <div class="listing-space-thumb">
                <img src="${spaceImageSrc(img)}" alt="" onerror="this.src='images/kuba-logo.jpeg'">
                <button type="button" onclick="removeHotelRoomKeptImage('${kind}', ${index})" title="حذف">&times;</button>
            </div>
        `),
        ...pending.map((file, index) => `
            <div class="listing-space-thumb is-pending">
                <img src="${URL.createObjectURL(file)}" alt="">
                <button type="button" onclick="removeHotelRoomPendingImage('${kind}', ${index})" title="حذف">&times;</button>
            </div>
        `),
    ];
    preview.innerHTML = thumbs.join('') || `<span class="text-[11px] text-slate-400">${listingSpacesLang() === 'en' ? 'No photos yet' : 'لا توجد صور بعد'}</span>`;
}

function renderHotelRoomMediaPreviews() {
    renderHotelRoomPhotoThumbs('room');
    renderHotelRoomPhotoThumbs('bathroom');
    renderHotelRoomPhotoThumbs('kitchen');
}

function removeHotelRoomKeptImage(kind, index) {
    const list = hotelRoomKeptImages(kind);
    if (!list[index]) return;
    list.splice(index, 1);
    renderHotelRoomPhotoThumbs(kind);
}

function setHotelRoomPendingFiles(kind, files) {
    const input = hotelRoomPendingInput(kind);
    if (!input) return;
    const dt = new DataTransfer();
    files.forEach((file) => dt.items.add(file));
    input.files = dt.files;
}

function removeHotelRoomPendingImage(kind, index) {
    const files = Array.from(hotelRoomPendingInput(kind)?.files || []);
    files.splice(index, 1);
    setHotelRoomPendingFiles(kind, files);
    renderHotelRoomPhotoThumbs(kind);
}

function queueHotelRoomPendingFiles(kind, input) {
    const kept = hotelRoomKeptImages(kind);
    const incoming = Array.from(input?.files || []);
    const limit = hotelRoomPhotoLimit(kind);
    const roomLeft = Math.max(0, limit - kept.length);
    if (incoming.length > roomLeft) {
        showToast(
            kind === 'room'
                ? (listingSpacesLang() === 'en' ? 'Each room can have up to 6 photos' : 'يمكن إضافة 6 صور كحد أقصى للغرفة')
                : (listingSpacesLang() === 'en' ? 'Each space can have up to 4 photos' : 'كل مساحة تقبل حتى 4 صور'),
            'warning'
        );
    }
    setHotelRoomPendingFiles(kind, incoming.slice(0, roomLeft));
    renderHotelRoomPhotoThumbs(kind);
}

function previewHotelRoomSpaceImages(kind, input) {
    queueHotelRoomPendingFiles(kind === 'kitchen' ? 'kitchen' : 'bathroom', input);
}

function collectHotelRoomMediaPayload(payload) {
    const selected = selectedHotelRoomAmenities();
    payload.append('amenities', JSON.stringify(selected.amenities));
    payload.append('amenitiesAr', JSON.stringify(selected.amenitiesAr));

    const amenityDetails = {
        wifi: {
            enabled: selected.wifi,
            networkName: document.getElementById('hroom-wifi-ssid')?.value.trim() || '',
            password: document.getElementById('hroom-wifi-password')?.value || '',
            speed: document.getElementById('hroom-wifi-speed')?.value.trim() || '',
        },
        kitchen: {
            enabled: selected.kitchen,
            type: selected.kitchen ? 'kitchenette' : 'none',
        },
        parking: { enabled: false, spots: 0, notes: '', notesAr: '' },
    };
    payload.append('amenityDetails', JSON.stringify(amenityDetails));

    const bathroomKept = hotelRoomMediaState.bathroomImages.map((img) => relativeUploadPath(img)).filter(Boolean);
    const kitchenKept = hotelRoomMediaState.kitchenImages.map((img) => relativeUploadPath(img)).filter(Boolean);
    const bathroomFiles = Array.from(document.getElementById('hroom-bathroom-images')?.files || []).slice(0, Math.max(0, 4 - bathroomKept.length));
    const kitchenFiles = selected.kitchen
        ? Array.from(document.getElementById('hroom-kitchen-images')?.files || []).slice(0, Math.max(0, 4 - kitchenKept.length))
        : [];

    const spaces = [{
        key: 'bathroom-1',
        type: 'bathroom',
        title: 'Bathroom',
        titleAr: 'الحمام',
        images: bathroomKept,
        private: true,
    }];
    const map = [];
    if (bathroomFiles.length) {
        map.push({ key: 'bathroom-1', count: bathroomFiles.length });
        bathroomFiles.forEach((file) => payload.append('spaceImages', file));
    }
    if (selected.kitchen) {
        spaces.push({
            key: 'kitchen-1',
            type: 'kitchen',
            title: 'Kitchen',
            titleAr: 'المطبخ',
            images: kitchenKept,
            kitchenType: 'kitchenette',
        });
        if (kitchenFiles.length) {
            map.push({ key: 'kitchen-1', count: kitchenFiles.length });
            kitchenFiles.forEach((file) => payload.append('spaceImages', file));
        }
    }
    payload.append('spaces', JSON.stringify(spaces));
    payload.append('spaceImageMap', JSON.stringify(map));
    payload.append('images', JSON.stringify(hotelRoomMediaState.images.map((img) => relativeUploadPath(img)).filter(Boolean)));
    return { selected, amenityDetails };
}

document.addEventListener('DOMContentLoaded', () => {
    renderHotelRoomAmenityChips();
});

window.loadListingSpacesTab = loadListingSpacesTab;
window.saveListingSpaces = saveListingSpaces;
window.generateListingSpacesFromSpecs = generateListingSpacesFromSpecs;
window.addListingSpace = addListingSpace;
window.removeListingSpace = removeListingSpace;
window.removeListingSpaceImage = removeListingSpaceImage;
window.removeListingSpacePending = removeListingSpacePending;
window.queueListingSpaceFiles = queueListingSpaceFiles;
window.updateListingSpaceField = updateListingSpaceField;
window.toggleListingWifiFields = toggleListingWifiFields;
window.toggleListingParkingFields = toggleListingParkingFields;
window.toggleListingKitchenFields = toggleListingKitchenFields;
window.onHotelRoomAmenityChange = onHotelRoomAmenityChange;
window.previewHotelRoomSpaceImages = previewHotelRoomSpaceImages;
window.collectHotelRoomMediaPayload = collectHotelRoomMediaPayload;
window.selectedHotelRoomAmenities = selectedHotelRoomAmenities;
window.renderHotelRoomAmenityChips = renderHotelRoomAmenityChips;
window.ROOM_AMENITY_CHIPS = ROOM_AMENITY_CHIPS;
window.resetHotelRoomMediaState = resetHotelRoomMediaState;
window.fillHotelRoomMediaFromRoom = fillHotelRoomMediaFromRoom;
window.renderHotelRoomMediaPreviews = renderHotelRoomMediaPreviews;
window.removeHotelRoomKeptImage = removeHotelRoomKeptImage;
window.removeHotelRoomPendingImage = removeHotelRoomPendingImage;
window.queueHotelRoomPendingFiles = queueHotelRoomPendingFiles;
window.hotelRoomMediaState = hotelRoomMediaState;
window.relativeUploadPath = relativeUploadPath;
