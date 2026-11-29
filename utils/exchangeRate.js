const mongoose = require('mongoose');

const FRANKFURTER_URL = 'https://api.frankfurter.dev/v2/rates?base=EUR&quotes=USD,EGP';

const rateSchema = new mongoose.Schema(
    {
        key: { type: String, required: true, unique: true },
        usdPerEgp: { type: Number, required: true },
        asOf: { type: String, default: '' },
    },
    { timestamps: true }
);

const ExchangeRate = mongoose.models.ExchangeRate || mongoose.model('ExchangeRate', rateSchema);

let memory = { usdPerEgp: null, asOf: '', fetchedOn: '' };

const todayKey = () => new Date().toISOString().slice(0, 10);

const readRate = (payload) => {
    if (Array.isArray(payload)) {
        const usd = payload.find((row) => row.quote === 'USD');
        const egp = payload.find((row) => row.quote === 'EGP');
        if (!usd || !egp || !Number(egp.rate)) return null;
        return {
            usdPerEgp: Number(usd.rate) / Number(egp.rate),
            asOf: usd.date || egp.date || '',
        };
    }
    const rates = payload?.rates || payload?.quotes || null;
    if (rates && rates.USD && rates.EGP) {
        return {
            usdPerEgp: Number(rates.USD) / Number(rates.EGP),
            asOf: payload.date || '',
        };
    }
    return null;
};

const remember = async (rate) => {
    memory = { ...rate, fetchedOn: todayKey() };
    if (mongoose.connection.readyState !== 1) return;
    try {
        await ExchangeRate.updateOne(
            { key: 'EGP_USD' },
            { $set: { key: 'EGP_USD', usdPerEgp: rate.usdPerEgp, asOf: rate.asOf } },
            { upsert: true }
        );
    } catch (err) {
        console.error('[currency] save failed:', err.message);
    }
};

const loadStored = async () => {
    if (memory.usdPerEgp || mongoose.connection.readyState !== 1) return memory.usdPerEgp;
    const row = await ExchangeRate.findOne({ key: 'EGP_USD' }).lean();
    if (!row?.usdPerEgp) return null;
    memory = { usdPerEgp: row.usdPerEgp, asOf: row.asOf || '', fetchedOn: '' };
    return memory.usdPerEgp;
};

const getUsdPerEgp = async () => {
    if (memory.usdPerEgp && memory.fetchedOn === todayKey()) return memory.usdPerEgp;
    try {
        const response = await fetch(FRANKFURTER_URL);
        const payload = await response.json();
        const rate = readRate(payload);
        if (rate?.usdPerEgp) {
            await remember(rate);
            return rate.usdPerEgp;
        }
    } catch (err) {
        console.error('[currency] Frankfurter failed:', err.message);
    }
    return loadStored();
};

const convertEgp = (amount, usdPerEgp) => {
    const value = Number(amount);
    if (!Number.isFinite(value)) return amount;
    return Math.round(value * usdPerEgp * 100) / 100;
};

const MONEY_KEYS = new Set([
    'price',
    'basePrice',
    'finalPrice',
    'fullDayPrice',
    'pricePerHour',
    'pricePerDay',
    'priceBefore',
    'priceAfter',
    'cleaningFee',
    'totalPrice',
    'unitPrice',
    'subtotal',
    'amount',
]);

const stampCurrency = (value, code, seen = new WeakSet()) => {
    if (!value || typeof value !== 'object') return;
    if (seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) {
        value.forEach((item) => stampCurrency(item, code, seen));
        return;
    }
    if (value.pricing && typeof value.pricing === 'object') value.pricing.currency = code;
    if (typeof value.currency === 'string') value.currency = code;
    else if (value.price !== undefined || value.totalPrice !== undefined || value.priceAfter !== undefined) {
        value.currency = code;
    }
    Object.values(value).forEach((item) => {
        if (item && typeof item === 'object') stampCurrency(item, code, seen);
    });
};

const convertTree = (value, usdPerEgp, seen = new WeakSet()) => {
    if (!value || typeof value !== 'object') return;
    if (seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) {
        value.forEach((item) => convertTree(item, usdPerEgp, seen));
        return;
    }

    Object.keys(value).forEach((key) => {
        const item = value[key];
        if (key === 'discountValue' && value.discountType === 'fixed' && typeof item === 'number') {
            value[key] = convertEgp(item, usdPerEgp);
            return;
        }
        if (key === 'total' && typeof item === 'number' && (value.currency || value.lines || value.unitPrice !== undefined)) {
            value[key] = convertEgp(item, usdPerEgp);
            return;
        }
        if (MONEY_KEYS.has(key) && typeof item === 'number') {
            value[key] = convertEgp(item, usdPerEgp);
            return;
        }
        if (item && typeof item === 'object') convertTree(item, usdPerEgp, seen);
    });

    if (value.pricing && typeof value.pricing === 'object') value.pricing.currency = 'USD';
    if (typeof value.currency === 'string' || value.price !== undefined || value.totalPrice !== undefined || value.priceAfter !== undefined) {
        if (value.price !== undefined || value.totalPrice !== undefined || value.priceAfter !== undefined || typeof value.currency === 'string') {
            value.currency = 'USD';
        }
    }
};

const applyDisplayCurrency = async (payload, locale) => {
    if (!payload || typeof payload !== 'object') return payload;
    if (locale === 'ar') {
        stampCurrency(payload, 'EGP');
        return payload;
    }
    const usdPerEgp = await getUsdPerEgp();
    if (!usdPerEgp) {
        stampCurrency(payload, 'EGP');
        return payload;
    }
    convertTree(payload, usdPerEgp);
    return payload;
};

module.exports = {
    getUsdPerEgp,
    applyDisplayCurrency,
};
