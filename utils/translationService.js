const crypto = require('crypto');
const mongoose = require('mongoose');

const MYMEMORY_URL = 'https://api.mymemory.translated.net/get';
const CHUNK = 450;

/**
 * Arabic is the source. These are the only languages stored up front.
 * Any other code the app sends is translated on demand and stored too.
 */
const WORLD_LANGS = ['en', 'fr', 'de', 'ru'];

const translationSchema = new mongoose.Schema(
    {
        sourceLang: { type: String, required: true },
        targetLang: { type: String, required: true },
        sourceHash: { type: String, required: true },
        source: { type: String, required: true },
        text: { type: String, required: true },
    },
    { timestamps: true }
);

translationSchema.index({ sourceLang: 1, targetLang: 1, sourceHash: 1 }, { unique: true });

const StoredTranslation = mongoose.models.StoredTranslation
    || mongoose.model('StoredTranslation', translationSchema);

const memory = new Map();
const inflight = new Map();
const uiPhrases = new Set();
let cacheLoaded = false;
let quotaBlockedUntil = 0;

const hashSource = (value) => crypto.createHash('sha1').update(value).digest('hex');
const cacheKey = (sourceLang, targetLang, source) => `${sourceLang}|${targetLang}|${source}`;

const hasArabic = (value) => /[\u0600-\u06FF]/.test(String(value || ''));

const arabicCount = (value) => (String(value || '').match(/[\u0600-\u06FF]/g) || []).length;

/** A failed machine translation must not be cached as if it succeeded. */
const isUsableTranslation = (translated, source, targetLang) => {
    const text = String(translated || '').trim();
    const original = String(source || '').trim();
    if (!text || /ترجمة المصطلح|MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(text)) return false;
    if (text === original) {
        if (hasArabic(original) || targetLang === 'ar') return false;
        return original.split(/\s+/).filter(Boolean).length === 1 && original.length <= 40;
    }
    if (targetLang === 'ar') return true;
    const before = arabicCount(original);
    if (!before) return true;
    return arabicCount(text) < before * 0.6;
};

const shouldTranslate = (value) => {
    const text = String(value || '').trim();
    if (text.length < 2) return false;
    if (/^https?:\/\//i.test(text)) return false;
    if (/^[\d\s.,+\-/%]+$/.test(text)) return false;
    if (!/\p{L}/u.test(text)) return false;
    return true;
};

const registerUiPhrases = (phrases) => {
    (phrases || []).forEach((phrase) => {
        const text = String(phrase || '').trim();
        if (text) uiPhrases.add(text);
    });
};

const lookupSync = (source, sourceLang, targetLang) => {
    const text = String(source || '').trim();
    if (!text || !targetLang) return '';
    if (sourceLang === targetLang) return text;
    return memory.get(cacheKey(sourceLang, targetLang, text)) || '';
};

const remember = (sourceLang, targetLang, source, text) => {
    memory.set(cacheKey(sourceLang, targetLang, source), text);
};

const ensureCacheLoaded = async () => {
    if (cacheLoaded || mongoose.connection.readyState !== 1) return;
    cacheLoaded = true;
    try {
        const rows = await StoredTranslation.find().select('sourceLang targetLang source text').lean();
        rows.forEach((row) => {
            if (row.source && row.text) remember(row.sourceLang, row.targetLang, row.source, row.text);
        });
    } catch (err) {
        cacheLoaded = false;
        console.error('[translate] cache load failed:', err.message);
    }
};

const persist = async (sourceLang, targetLang, source, text) => {
    if (mongoose.connection.readyState !== 1) return;
    const sourceHash = hashSource(source);
    try {
        await StoredTranslation.updateOne(
            { sourceLang, targetLang, sourceHash },
            { $set: { sourceLang, targetLang, sourceHash, source, text } },
            { upsert: true }
        );
    } catch (err) {
        if (err.code !== 11000) console.error('[translate] save failed:', err.message);
    }
};

const callMyMemory = async (text, sourceLang, targetLang) => {
    if (Date.now() < quotaBlockedUntil) return '';
    const params = new URLSearchParams({
        q: text,
        langpair: `${sourceLang}|${targetLang}`,
    });
    const email = process.env.MYMEMORY_EMAIL || process.env.TRANSLATION_EMAIL;
    if (email) params.set('de', email);

    const response = await fetch(MYMEMORY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params,
    });
    const payload = await response.json().catch(() => ({}));
    const translated = payload?.responseData?.translatedText;
    if (!translated || /MYMEMORY WARNING/i.test(translated) || /QUERY LENGTH LIMIT/i.test(translated)) {
        if (/AVAILABLE FREE TRANSLATIONS|QUERY LENGTH LIMIT/i.test(String(translated || payload?.responseDetails || ''))) {
            quotaBlockedUntil = Date.now() + (6 * 60 * 60 * 1000);
            console.error('[translate] MyMemory quota reached. Stored translations will be reused.');
        }
        return '';
    }
    if (payload.responseStatus && Number(payload.responseStatus) !== 200) return '';
    return String(translated).trim();
};

const splitChunks = (text) => {
    if (text.length <= CHUNK) return [text];
    const parts = [];
    let rest = text;
    while (rest.length > CHUNK) {
        let cut = rest.lastIndexOf('\n', CHUNK);
        if (cut < 80) cut = rest.lastIndexOf(' ', CHUNK);
        if (cut < 80) cut = CHUNK;
        parts.push(rest.slice(0, cut));
        rest = rest.slice(cut);
    }
    if (rest) parts.push(rest);
    return parts;
};

const translatePlain = async (text, targetLang, sourceLang) => {
    const chunks = splitChunks(text);
    const out = [];
    for (const chunk of chunks) {
        const piece = chunk.trim() ? await callMyMemory(chunk, sourceLang, targetLang) : chunk;
        if (!piece && chunk.trim()) return '';
        out.push(piece || chunk);
    }
    return out.join('');
};

const translateText = async (value, targetLang, sourceLang = 'ar') => {
    const source = String(value || '').trim();
    const target = String(targetLang || '').toLowerCase();
    const from = String(sourceLang || 'ar').toLowerCase();
    if (!source || !target) return '';
    if (from === target) return source;
    if (from === 'ar' && !hasArabic(source)) return source;
    if (!shouldTranslate(source)) return source;

    await ensureCacheLoaded();
    const stored = lookupSync(source, from, target);
    if (stored) return stored;

    const key = cacheKey(from, target, source);
    if (inflight.has(key)) return inflight.get(key);

    const job = (async () => {
        const translated = source.includes('<')
            ? await translateHtml(source, target, from)
            : await translatePlain(source, target, from);
        if (!isUsableTranslation(translated, source, target)) return '';
        remember(from, target, source, translated);
        await persist(from, target, source, translated);
        return translated;
    })().finally(() => inflight.delete(key));

    inflight.set(key, job);
    return job;
};

const translateHtml = async (html, targetLang, sourceLang) => {
    const parts = String(html).split(/(<[^>]+>)/g);
    const out = [];
    for (const part of parts) {
        if (!part) continue;
        if (part.startsWith('<')) {
            out.push(part);
            continue;
        }
        if (!shouldTranslate(part) || (sourceLang === 'ar' && !hasArabic(part))) {
            out.push(part);
            continue;
        }
        const translated = await translatePlain(part, targetLang, sourceLang);
        out.push(translated || part);
    }
    return out.join('');
};

const isQuotaBlocked = () => Date.now() < quotaBlockedUntil;

const jobs = [];
let activeJobs = 0;

const pump = () => {
    while (activeJobs < 2 && jobs.length) {
        const job = jobs.shift();
        activeJobs += 1;
        Promise.resolve()
            .then(job)
            .catch((err) => console.error('[translate]', err.message))
            .finally(() => {
                activeJobs -= 1;
                pump();
            });
    }
};

const queueTranslations = (texts) => {
    const unique = [...new Set((texts || []).map((item) => String(item || '').trim()).filter(shouldTranslate))];
    unique.forEach((text) => {
        const from = hasArabic(text) ? 'ar' : 'en';
        const targets = from === 'ar' ? WORLD_LANGS : ['ar', 'fr', 'de', 'ru'];
        targets.forEach((lang) => {
            jobs.push(() => translateText(text, lang, from));
        });
    });
    pump();
};

const mapPool = async (items, limit, worker) => {
    const queue = [...items];
    const runners = Array.from({ length: Math.min(limit, queue.length) }, async () => {
        while (queue.length) {
            const item = queue.shift();
            await worker(item);
        }
    });
    await Promise.all(runners);
};

const collectSources = (value, bucket, seen) => {
    if (!value || typeof value !== 'object') return;
    if (typeof value.toObject === 'function' && (value.$__ || value.$isMongooseDocument)) {
        collectSources(value.toObject({ virtuals: true }), bucket, seen);
        return;
    }
    if (seen.has(value)) return;
    seen.add(value);

    if (Array.isArray(value)) {
        value.forEach((item) => collectSources(item, bucket, seen));
        return;
    }

    Object.entries(value).forEach(([key, item]) => {
        if (key.endsWith('Ar') && key.length > 2) {
            if (typeof item === 'string' && hasArabic(item)) bucket.add(item.trim());
            if (Array.isArray(item)) {
                item.forEach((entry) => {
                    if (typeof entry === 'string' && hasArabic(entry)) bucket.add(entry.trim());
                });
            }
        }
        if (item && typeof item === 'object') collectSources(item, bucket, seen);
    });
};

const warmLocale = async (value, locale, extraPhrases) => {
    const target = String(locale || '').toLowerCase();
    if (!target || target === 'ar' || target === 'en') return;
    const texts = new Set(uiPhrases);
    (extraPhrases || []).forEach((phrase) => {
        if (hasArabic(phrase)) texts.add(String(phrase).trim());
    });
    collectSources(value, texts, new WeakSet());
    await ensureCacheLoaded();
    const missing = [...texts].filter((text) => shouldTranslate(text) && hasArabic(text) && !lookupSync(text, 'ar', target));
    const now = missing.slice(0, 80);
    await mapPool(now, 4, async (text) => {
        try {
            await translateText(text, target, 'ar');
        } catch (err) {
            console.error('[translate]', err.message);
        }
    });
    missing.slice(80).forEach((text) => queueTranslations([text]));
};

const pairKeys = (field) => {
    if (field.endsWith('En')) {
        const base = field.slice(0, -2);
        return { en: field, ar: `${base}Ar` };
    }
    return { en: field, ar: `${field}Ar` };
};

const fillPairs = async (doc, fields) => {
    const sources = [];
    if (!doc) return sources;
    for (const field of fields) {
        const { en, ar } = pairKeys(field);
        let arabic = String(doc[ar] || '').trim();
        let english = String(doc[en] || '').trim();
        if (!arabic && hasArabic(english)) {
            arabic = english;
            doc[ar] = arabic;
        }
        if (!arabic || !hasArabic(arabic)) continue;

        const modified = typeof doc.isModified === 'function'
            ? (doc.isNew || doc.isModified(ar) || doc.isModified(en))
            : true;
        const englishNeedsTranslation = !english || english === arabic || hasArabic(english);
        if (!modified && !englishNeedsTranslation) continue;
        if (!englishNeedsTranslation && typeof doc.isModified === 'function' && !doc.isModified(ar)) continue;

        try {
            const translated = await translateText(arabic, 'en', 'ar');
            doc[en] = translated || arabic;
        } catch (err) {
            console.error('[translate]', err.message);
            if (!english) doc[en] = arabic;
        }
        sources.push(arabic);
    }
    return sources;
};

const bindArabicSource = (schema, fields) => {
    schema.pre('save', async function saveArabicSource() {
        const sources = await fillPairs(this, fields);
        queueTranslations(sources);
    });
};

module.exports = {
    WORLD_LANGS,
    hasArabic,
    registerUiPhrases,
    lookupSync,
    translateText,
    queueTranslations,
    warmLocale,
    fillPairs,
    bindArabicSource,
    isQuotaBlocked,
    ensureCacheLoaded,
};
