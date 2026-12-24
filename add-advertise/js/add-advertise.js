/* global tailwind */

const API = '/api/v1';

const state = {
    lang: localStorage.getItem('kuba_add_ad_lang') || 'ar',
    step: 1,
    contactEmail: '',
    contactVerificationToken: '',
    lookupsLoaded: false,
    categories: [],
    unitTypes: [],
    cities: [],
    regions: [],
    submitting: false,
};

const T = {
    ar: {
        pageTitle: 'إضافة إعلانك على كوبا',
        pageSub: 'قدّم طلبك بخطوات بسيطة — سنراجعه ونتواصل معك على بريدك الشخصي.',
        step1: 'البريد',
        step2: 'التحقق',
        step3: 'البيانات',
        step4: 'تم',
        contactTitle: 'تحقق من بريدك الشخصي',
        contactHint: 'هذا البريد يستقبل إشعارات الطلب (قيد المراجعة، القبول، أو الرفض).',
        contactEmail: 'البريد الشخصي',
        sendOtp: 'إرسال رمز التحقق',
        otpTitle: 'أدخل رمز التحقق',
        otpHint: 'أرسلنا رمزاً من 6 أرقام إلى',
        otp: 'رمز OTP',
        verify: 'تأكيد البريد',
        resend: 'إعادة الإرسال',
        formTitle: 'بيانات الإعلان وحساب لوحة المالك',
        sectionContact: 'حساب لوحة التحكم (بعد القبول)',
        sectionListing: 'تفاصيل الإعلان',
        ownerName: 'اسم المالك',
        ownerEmail: 'بريد الداشبورد (@kuba-app.com)',
        ownerPassword: 'كلمة مرور الداشبورد',
        ownerPhone: 'رقم الهاتف',
        title: 'عنوان الإعلان',
        category: 'التصنيف',
        unitType: 'نوع الوحدة',
        city: 'المدينة',
        region: 'المنطقة',
        location: 'الموقع',
        detailedAddress: 'العنوان التفصيلي',
        mapUrl: 'رابط خرائط جوجل',
        mapUrlHint: 'الصق رابط المكان من خرائط جوجل (مشاركة ← نسخ الرابط)',
        errMapUrl: 'رابط خرائط جوجل غير صالح',
        lat: 'خط العرض',
        lng: 'خط الطول',
        description: 'الوصف',
        price: 'السعر الأساسي (دولار)',
        mainImage: 'الصورة الرئيسية',
        gallery: 'صور إضافية (حتى 20)',
        submit: 'إرسال الطلب للمراجعة',
        back: 'رجوع',
        successTitle: 'تم تسجيل طلبك',
        successBody: 'طلبك قيد المراجعة. ستصلك رسالة على بريدك الشخصي عند القبول أو الرفض. بعد القبول ادخل لوحة المالك عبر /admin ببريد @kuba-app.com.',
        home: 'العودة للرئيسية',
        newRequest: 'طلب جديد',
        loading: 'جاري التحميل...',
        errNetwork: 'تحقق من الاتصال وحاول مرة أخرى',
        ownerEmailHint: 'مثال: myunit@kuba-app.com',
    },
    en: {
        pageTitle: 'Add your listing on Kuba',
        pageSub: 'Submit in a few steps — we review your request and email updates to your personal address.',
        step1: 'Email',
        step2: 'Verify',
        step3: 'Details',
        step4: 'Done',
        contactTitle: 'Verify your personal email',
        contactHint: 'This address receives request updates (pending, approved, or rejected).',
        contactEmail: 'Personal email',
        sendOtp: 'Send verification code',
        otpTitle: 'Enter verification code',
        otpHint: 'We sent a 6-digit code to',
        otp: 'OTP code',
        verify: 'Verify email',
        resend: 'Resend code',
        formTitle: 'Listing & owner dashboard account',
        sectionContact: 'Dashboard account (after approval)',
        sectionListing: 'Listing details',
        ownerName: 'Owner name',
        ownerEmail: 'Dashboard email (@kuba-app.com)',
        ownerPassword: 'Dashboard password',
        ownerPhone: 'Phone',
        title: 'Listing title',
        category: 'Category',
        unitType: 'Unit type',
        city: 'City',
        region: 'Region',
        location: 'Location',
        detailedAddress: 'Detailed address',
        mapUrl: 'Google Maps link',
        mapUrlHint: 'Paste the place link from Google Maps (Share → Copy link)',
        errMapUrl: 'That Google Maps link is not valid',
        lat: 'Latitude',
        lng: 'Longitude',
        description: 'Description',
        price: 'Base price (USD)',
        mainImage: 'Main image',
        gallery: 'Gallery (up to 20)',
        submit: 'Submit for review',
        back: 'Back',
        successTitle: 'Request submitted',
        successBody: 'Your request is under review. We will email your personal address when it is approved or rejected. After approval, sign in at /admin with your @kuba-app.com credentials.',
        home: 'Back to home',
        newRequest: 'New request',
        loading: 'Loading...',
        errNetwork: 'Check your connection and try again',
        ownerEmailHint: 'e.g. myunit@kuba-app.com',
    },
};

function t(key) {
    return T[state.lang][key] || key;
}

function setLang(lang) {
    state.lang = lang;
    localStorage.setItem('kuba_add_ad_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (key && T[lang][key]) el.textContent = T[lang][key];
    });
    const langBtn = document.getElementById('lang-btn-text');
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
    const addressField = document.getElementById('field-address');
    if (addressField) {
        addressField.placeholder = lang === 'ar'
            ? 'الكورنيش، بجوار المارينا، عمارة 12، الدور الثالث'
            : 'Corniche, next to the marina, building 12, 3rd floor';
    }
    renderSteps();
}

function showToast(message, type = 'ok') {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.className = `toast show ${type === 'err' ? 'err' : 'ok'}`;
    setTimeout(() => el.classList.remove('show'), 4500);
}

async function apiJson(path, body, method = 'POST') {
    const res = await fetch(`${API}${path}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Accept-Language': state.lang,
            lang: state.lang,
        },
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(data.message || data.error || `HTTP ${res.status}`);
    }
    return data;
}

function renderSteps() {
    for (let i = 1; i <= 4; i += 1) {
        const dot = document.getElementById(`step-dot-${i}`);
        const label = document.getElementById(`step-label-${i}`);
        if (dot) {
            dot.classList.remove('active', 'done');
            if (i === state.step) dot.classList.add('active');
            else if (i < state.step) dot.classList.add('done');
        }
        if (label) {
            label.textContent = t(`step${i}`);
        }
    }
    document.querySelectorAll('.panel-step').forEach((panel) => {
        const n = Number(panel.dataset.step);
        panel.classList.toggle('active', n === state.step);
    });
}

function goStep(n) {
    state.step = n;
    renderSteps();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function loadLookups() {
    if (state.lookupsLoaded) return;
    const [catRes, utRes, cityRes] = await Promise.all([
        fetch(`${API}/categories?lang=${state.lang}`),
        fetch(`${API}/unit-types?lang=${state.lang}`),
        fetch(`${API}/cities?lang=${state.lang}`),
    ]);
    const catJson = await catRes.json();
    const utJson = await utRes.json();
    const cityJson = await cityRes.json();
    state.categories = catJson.data?.categories || catJson.data?.data?.categories || [];
    state.unitTypes = utJson.data?.unitTypes || utJson.data?.data?.unitTypes || [];
    state.cities = cityJson.data?.cities || cityJson.data?.data?.cities || [];

    fillCategorySelect('field-category', state.categories);
    fillSelect('field-unit-type', state.unitTypes, (u) => u.nameAr || u.name);
    fillSelect('field-city', state.cities, (c) => c.nameAr || c.name);
    state.lookupsLoaded = true;
}

function fillSelect(id, items, labelFn) {
    const sel = document.getElementById(id);
    if (!sel) return;
    const placeholder = state.lang === 'ar' ? '-- اختر --' : '-- Select --';
    sel.innerHTML = `<option value="">${placeholder}</option>` + items.map((item) => {
        const val = item.id || item._id;
        return `<option value="${val}">${labelFn(item)}</option>`;
    }).join('');
}

function fillCategorySelect(id, items) {
    const sel = document.getElementById(id);
    if (!sel) return;
    const placeholder = state.lang === 'ar' ? '-- اختر --' : '-- Select --';
    const groups = new Map();
    (items || []).forEach((item) => {
        const section = item.section && typeof item.section === 'object' ? item.section : null;
        const key = section ? String(section.id || section._id || section.name || '') : '';
        const label = section
            ? (state.lang === 'ar' ? (section.nameAr || section.name) : (section.name || section.nameAr))
            : (state.lang === 'ar' ? 'بدون قسم' : 'No section');
        if (!groups.has(key)) groups.set(key, { label, items: [] });
        groups.get(key).items.push(item);
    });
    const html = [`<option value="">${placeholder}</option>`];
    groups.forEach((group) => {
        html.push(`<optgroup label="${group.label}">`);
        group.items.forEach((item) => {
            const val = item.id || item._id;
            html.push(`<option value="${val}">${item.nameAr || item.name}</option>`);
        });
        html.push('</optgroup>');
    });
    sel.innerHTML = html.join('');
}

async function onCityChange() {
    const cityId = document.getElementById('field-city')?.value;
    const regionSel = document.getElementById('field-region');
    if (!regionSel) return;
    if (!cityId) {
        regionSel.innerHTML = '<option value="">--</option>';
        return;
    }
    const res = await fetch(`${API}/cities/${cityId}/regions?lang=${state.lang}`);
    const json = await res.json();
    const regions = json.data?.regions || [];
    state.regions = regions;
    fillSelect('field-region', regions, (r) => r.nameAr || r.name);
}

async function sendOtp() {
    const input = document.getElementById('field-contact-email');
    const email = input?.value?.trim().toLowerCase();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        showToast(state.lang === 'ar' ? 'أدخل بريداً صالحاً' : 'Enter a valid email', 'err');
        return;
    }
    const btn = document.getElementById('btn-send-otp');
    if (btn) btn.disabled = true;
    try {
        await apiJson('/register-as-owner/contact-otp', { contactEmail: email });
        state.contactEmail = email;
        document.getElementById('otp-email-display').textContent = email;
        document.getElementById('field-form-contact').value = email;
        showToast(state.lang === 'ar' ? 'تم إرسال الرمز' : 'Code sent');
        goStep(2);
    } catch (e) {
        showToast(e.message || t('errNetwork'), 'err');
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function verifyOtp() {
    const otp = document.getElementById('field-otp')?.value?.trim();
    if (!otp || otp.length < 4) {
        showToast(state.lang === 'ar' ? 'أدخل الرمز' : 'Enter the code', 'err');
        return;
    }
    const btn = document.getElementById('btn-verify-otp');
    if (btn) btn.disabled = true;
    try {
        const data = await apiJson('/register-as-owner/verify-contact-otp', {
            contactEmail: state.contactEmail,
            otp,
        });
        state.contactVerificationToken = data.data?.contactVerificationToken || '';
        document.getElementById('field-verification-token').value = state.contactVerificationToken;
        showToast(state.lang === 'ar' ? 'تم التحقق' : 'Verified');
        await loadLookups();
        goStep(3);
    } catch (e) {
        showToast(e.message || t('errNetwork'), 'err');
    } finally {
        if (btn) btn.disabled = false;
    }
}

function previewImages() {
    const main = document.getElementById('field-image');
    const prev = document.getElementById('preview-main');
    if (prev && main?.files?.[0]) {
        prev.src = URL.createObjectURL(main.files[0]);
        prev.classList.remove('hidden');
    }
}

function coordinatesFromMapUrl(value) {
    const raw = String(value || '');
    const patterns = [
        /@(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/,
        /[?&](?:q|ll|query)=(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/i,
        /!3d(-?\d{1,3}(?:\.\d+)?)!4d(-?\d{1,3}(?:\.\d+)?)/,
    ];
    for (let i = 0; i < patterns.length; i += 1) {
        const match = raw.match(patterns[i]);
        if (!match) continue;
        const latitude = Number(match[1]);
        const longitude = Number(match[2]);
        if (latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180) {
            return { latitude, longitude };
        }
    }
    return null;
}

function isMapsLink(value) {
    const raw = String(value || '').trim();
    if (!raw) return true;
    try {
        const url = new URL(raw);
        if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
        const host = url.hostname.toLowerCase();
        if (host === 'maps.app.goo.gl') return true;
        if (host === 'goo.gl' || host === 'www.goo.gl') return url.pathname.toLowerCase().startsWith('/maps');
        if (host === 'maps.google.com' || host.startsWith('maps.google.')) return true;
        if (!/(^|\.)google\.[a-z.]+$/i.test(host)) return false;
        return url.pathname.toLowerCase().includes('/maps')
            || url.searchParams.has('q')
            || url.searchParams.has('ll')
            || url.searchParams.has('query');
    } catch (_) {
        return false;
    }
}

async function fillCoordsFromMapLink() {
    const link = document.getElementById('field-map-url')?.value?.trim();
    let coords = coordinatesFromMapUrl(link);
    if (!coords && link) {
        try {
            const res = await fetch(`${API}/maps/resolve`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: link }),
            });
            const payload = await res.json().catch(() => ({}));
            if (payload?.data?.latitude != null && payload?.data?.longitude != null) {
                coords = {
                    latitude: Number(payload.data.latitude),
                    longitude: Number(payload.data.longitude),
                };
            }
        } catch (_) {}
    }
    if (!coords) return;
    const latInput = document.querySelector('[name="latitude"]');
    const lngInput = document.querySelector('[name="longitude"]');
    if (latInput && !latInput.value.trim()) latInput.value = String(coords.latitude);
    if (lngInput && !lngInput.value.trim()) lngInput.value = String(coords.longitude);
}

async function submitListing(e) {
    e.preventDefault();
    if (state.submitting) return;

    const form = document.getElementById('listing-form');
    const token = document.getElementById('field-verification-token')?.value;
    if (!token) {
        showToast(state.lang === 'ar' ? 'حقق من البريد أولاً' : 'Verify email first', 'err');
        goStep(1);
        return;
    }

    const ownerEmail = form.ownerEmail.value.trim().toLowerCase();
    if (!/@kuba-app\.com$/i.test(ownerEmail)) {
        showToast(state.lang === 'ar' ? 'بريد الداشبورد يجب أن ينتهي بـ @kuba-app.com' : 'Dashboard email must end with @kuba-app.com', 'err');
        return;
    }

    const mapLink = form.mapUrl?.value?.trim() || '';
    if (mapLink && !isMapsLink(mapLink)) {
        showToast(t('errMapUrl'), 'err');
        return;
    }
    await fillCoordsFromMapLink();

    const fd = new FormData(form);
    const detailedAddress = form.address?.value?.trim() || '';
    fd.set('address', detailedAddress);
    fd.set('addressAr', detailedAddress);
    fd.set('contactEmail', state.contactEmail);
    fd.set('contactVerificationToken', token);
    fd.set('pricing[basePrice]', form.price.value || '0');
    fd.set('pricing[currency]', 'USD');
    fd.set('currency', 'USD');
    fd.set('pricing[pricingUnit]', 'per_night');

    const btn = document.getElementById('btn-submit-listing');
    state.submitting = true;
    if (btn) btn.disabled = true;

    try {
        const res = await fetch(`${API}/register-as-owner`, {
            method: 'POST',
            headers: { 'Accept-Language': state.lang, lang: state.lang, currency: 'USD' },
            body: fd,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
        showToast(data.message || t('successTitle'));
        goStep(4);
    } catch (err) {
        showToast(err.message || t('errNetwork'), 'err');
    } finally {
        state.submitting = false;
        if (btn) btn.disabled = false;
    }
}

function resetFlow() {
    state.step = 1;
    state.contactVerificationToken = '';
    state.contactEmail = '';
    document.getElementById('listing-form')?.reset();
    document.getElementById('field-otp').value = '';
    document.getElementById('field-contact-email').value = '';
    document.getElementById('preview-main')?.classList.add('hidden');
    renderSteps();
}

document.addEventListener('DOMContentLoaded', () => {
    setLang(state.lang);
    document.getElementById('lang-btn')?.addEventListener('click', () => {
        setLang(state.lang === 'ar' ? 'en' : 'ar');
    });
    document.getElementById('btn-send-otp')?.addEventListener('click', sendOtp);
    document.getElementById('btn-verify-otp')?.addEventListener('click', verifyOtp);
    document.getElementById('btn-resend-otp')?.addEventListener('click', () => {
        goStep(1);
    });
    document.getElementById('btn-back-otp')?.addEventListener('click', () => goStep(1));
    document.getElementById('field-city')?.addEventListener('change', onCityChange);
    document.getElementById('field-image')?.addEventListener('change', previewImages);
    document.getElementById('field-map-url')?.addEventListener('change', fillCoordsFromMapLink);
    document.getElementById('listing-form')?.addEventListener('submit', submitListing);
    document.getElementById('btn-new-request')?.addEventListener('click', resetFlow);
    renderSteps();
});