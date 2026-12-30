const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

const CONTACT_WORDS = [
    'whatsapp', 'واتساب', 'واتس', 'واتس اب', 'واتسآب',
    'instagram', 'انستجرام', 'انستغرام', 'انستا',
    'facebook', 'فيسبوك', 'فيس بوك',
    'telegram', 'تليجرام', 'تلجرام',
    'linkedin', 'لينكدإن', 'لينكد ان', 'لينكدان',
    'snapchat', 'سناب شات', 'سناب',
    'tiktok', 'تيك توك', 'تيكتوك',
    'فايبر', 'viber',
];

const CONTACT_PHRASES = [
    'هات رقم', 'هات رقمك', 'رقم موبايلك', 'رقم تليفونك', 'رقم تلفونك',
    'ابعت رقم', 'ابعتلي رقم', 'كلمني واتس', 'كلمني على', 'كلمني برا',
    'تواصل معايا برا', 'خارج التطبيق', 'برا السيستم',
    'your number', 'phone number', 'call me', 'text me', 'whatsapp me',
    'send me your', 'contact me on',
];

const URL_PATTERN = /(?:https?:\/\/|www\.)[^\s]+|\b(?:wa\.me|t\.me|bit\.ly|tinyurl\.com|linktr\.ee)\/[^\s]+/i;
const EMAIL_PATTERN = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const HANDLE_PATTERN = /(^|[\s])@[a-z0-9._]{3,}/i;
const PHONE_CANDIDATE = /(?:\+?\d[\d\s\-().]{8,}\d)/g;

const normalizeDigits = (value) => String(value || '')
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)));

const normalizeText = (value) => normalizeDigits(value)
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();

const digitsOnly = (value) => normalizeDigits(value).replace(/\D/g, '');

const isPhoneNumber = (value) => {
    const digits = digitsOnly(value);
    if (digits.length < 10 || digits.length > 15) return false;
    if (/^01[0125]\d{8}$/.test(digits)) return true;
    if (/^201[0125]\d{8}$/.test(digits)) return true;
    if (/^00201[0125]\d{8}$/.test(digits)) return true;
    if (digits.length >= 10 && digits.length <= 15 && /^(?:\+|00)?\d+$/.test(normalizeDigits(value).replace(/[\s\-().]/g, ''))) {
        return digits.length >= 11;
    }
    return false;
};

const collectPhones = (text) => {
    const source = normalizeDigits(text);
    const found = [];
    const matches = source.match(PHONE_CANDIDATE) || [];
    matches.forEach((item) => {
        if (isPhoneNumber(item)) found.push(item.trim());
    });

    const spaced = source.match(/(?:\d[\s\-.]*){10,15}/g) || [];
    spaced.forEach((item) => {
        if (isPhoneNumber(item) && !found.includes(item.trim())) found.push(item.trim());
    });
    return found;
};

const inspectChatText = (text) => {
    const raw = String(text || '').trim();
    if (!raw) return { blocked: false, matches: [] };

    const normalized = normalizeText(raw);
    const matches = [];
    const add = (type, value) => {
        const clean = String(value || '').trim();
        if (!clean) return;
        if (matches.some((item) => item.type === type && item.value === clean)) return;
        matches.push({ type, value: clean });
    };

    collectPhones(raw).forEach((value) => add('phone', value));

    const email = raw.match(EMAIL_PATTERN);
    if (email) add('email', email[0]);

    const url = raw.match(URL_PATTERN);
    if (url) add('link', url[0]);

    if (HANDLE_PATTERN.test(raw)) {
        const handle = raw.match(HANDLE_PATTERN);
        add('handle', handle[0].trim());
    }

    CONTACT_WORDS.forEach((word) => {
        if (normalized.includes(normalizeText(word))) add('app', word);
    });

    CONTACT_PHRASES.forEach((phrase) => {
        if (normalized.includes(normalizeText(phrase))) add('phrase', phrase);
    });

    return {
        blocked: matches.length > 0,
        matches,
    };
};

module.exports = { inspectChatText, normalizeText };
