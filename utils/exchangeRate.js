const mongoose = require('mongoose');

const FRANKFURTER_URL = 'https://api.frankfurter.dev/v2/rates?base=USD';
const BASE_CURRENCY = 'USD';
const LEGACY_CURRENCY = 'EGP';

const LOCALE_CURRENCY = {
    ar: 'EGP',
    en: 'USD',
    fr: 'EUR',
    de: 'EUR',
    es: 'EUR',
    it: 'EUR',
    nl: 'EUR',
    pt: 'EUR',
    el: 'EUR',
    fi: 'EUR',
    tr: 'TRY',
    ru: 'RUB',
    zh: 'CNY',
    ja: 'JPY',
    ko: 'KRW',
    hi: 'INR',
    sv: 'SEK',
    no: 'NOK',
    da: 'DKK',
    pl: 'PLN',
    cs: 'CZK',
    hu: 'HUF',
    ro: 'RON',
    uk: 'UAH',
    he: 'ILS',
    th: 'THB',
    id: 'IDR',
    ms: 'MYR',
    vi: 'VND',
    fa: 'IRR',
    ur: 'PKR',
    bn: 'BDT',
};

const rateSchema = new mongoose.Schema(
    {
        key: { type: String, required: true, unique: true },
        usdPerEgp: { type: Number, default: null },
        rates: { type: Map, of: Number, default: undefined },
        asOf: { type: String, default: '' },
    },
    { timestamps: true }
);

const ExchangeRate = mongoose.models.ExchangeRate || mongoose.model('ExchangeRate', rateSchema);

let memory = { rates: null, asOf: '', fetchedOn: '' };

const todayKey = () => new Date().toISOString().slice(0, 10);

const normalizeCurrency = (value) => {
    const code = String(value || '').trim().toUpperCase();
    return /^[A-Z]{3}$/.test(code) ? code : '';
};

const currencyForLocale = (locale) => LOCALE_CURRENCY[String(locale || '').trim().toLowerCase()] || BASE_CURRENCY;

const readRates = (payload) => {
    const rates = { USD: 1 };
    let asOf = '';

    if (Array.isArray(payload)) {
        payload.forEach((row) => {
            const code = normalizeCurrency(row?.quote);
            const rate = Number(row?.rate);
            if (!code || !Number.isFinite(rate) || rate <= 0) return;
            rates[code] = rate;
            asOf = asOf || row.date || '';
        });
    } else {
        const source = payload?.rates || payload?.quotes || null;
        if (source && typeof source === 'object') {
            Object.entries(source).forEach(([code, rate]) => {
                const normalized = normalizeCurrency(code);
                const value = Number(rate);
                if (!normalized || !Number.isFinite(value) || value <= 0) return;
                rates[normalized] = value;
            });
            asOf = payload.date || '';
        }
    }

    if (!rates.EGP) return null;
    return { rates, asOf };
};

const remember = async (snapshot) => {
    memory = { ...snapshot, fetchedOn: todayKey() };
    if (mongoose.connection.readyState !== 1) return;
    try {
        await ExchangeRate.updateOne(
            { key: 'USD_RATES' },
            {
                $set: {
                    key: 'USD_RATES',
                    rates: snapshot.rates,
                    usdPerEgp: snapshot.rates.EGP ? 1 / snapshot.rates.EGP : null,
                    asOf: snapshot.asOf,
                },
            },
            { upsert: true }
        );
    } catch (err) {
        console.error('[currency] save failed:', err.message);
    }
};

const loadStored = async () => {
    if (memory.rates || mongoose.connection.readyState !== 1) return memory.rates;
    const row = await ExchangeRate.findOne({ key: { $in: ['USD_RATES', 'EGP_USD'] } }).lean();
    if (row?.rates && (row.rates.EGP || row.rates.get?.('EGP'))) {
        const rates = row.rates instanceof Map ? Object.fromEntries(row.rates) : { ...row.rates };
        rates.USD = 1;
        memory = { rates, asOf: row.asOf || '', fetchedOn: '' };
        return memory.rates;
    }
    if (row?.usdPerEgp) {
        memory = {
            rates: { USD: 1, EGP: 1 / Number(row.usdPerEgp) },
            asOf: row.asOf || '',
            fetchedOn: '',
        };
        return memory.rates;
    }
    return null;
};

const getRates = async () => {
    if (memory.rates && memory.fetchedOn === todayKey()) return memory.rates;
    try {
        const response = await fetch(FRANKFURTER_URL);
        const payload = await response.json();
        const snapshot = readRates(payload);
        if (snapshot?.rates) {
            await remember(snapshot);
            return snapshot.rates;
        }
    } catch (err) {
        console.error('[currency] Frankfurter failed:', err.message);
    }
    return loadStored();
};

const getUsdPerEgp = async () => {
    const rates = await getRates();
    if (!rates?.EGP) return null;
    return 1 / Number(rates.EGP);
};

const rateFor = (currency, rates) => {
    const code = normalizeCurrency(currency) || BASE_CURRENCY;
    if (code === BASE_CURRENCY) return 1;
    const rate = Number(rates?.[code]);
    return Number.isFinite(rate) && rate > 0 ? rate : null;
};

const convertAmount = (amount, fromCurrency, toCurrency, rates) => {
    const value = Number(amount);
    if (!Number.isFinite(value)) return amount;
    const from = normalizeCurrency(fromCurrency) || LEGACY_CURRENCY;
    const to = normalizeCurrency(toCurrency) || BASE_CURRENCY;
    if (from === to) return Math.round(value * 100) / 100;
    const fromRate = rateFor(from, rates);
    const toRate = rateFor(to, rates);
    if (!fromRate || !toRate) return Math.round(value * 100) / 100;
    const usd = value / fromRate;
    return Math.round(usd * toRate * 100) / 100;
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
    'pricePerNight',
    'listUnit',
    'listAmount',
    'ticketsSubtotal',
    'priceBefore',
    'priceAfter',
    'cleaningFee',
    'totalPrice',
    'unitPrice',
    'subtotal',
    'amount',
    'revenue',
    'roomSubtotal',
    'discount',
    'serviceFee',
    'taxes',
    'taxesAndService',
    'addOnsTotal',
    'beforeAddOns',
    'charges',
]);

const sourceCurrencyOf = (value, inherited) => {
    const own = normalizeCurrency(value?.pricing?.currency) || normalizeCurrency(value?.currency);
    if (own) return own;
    if (inherited) return inherited;
    return LEGACY_CURRENCY;
};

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

const convertTree = (value, targetCurrency, rates, inheritedSource, seen = new WeakSet()) => {
    if (!value || typeof value !== 'object') return;
    if (seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) {
        value.forEach((item) => convertTree(item, targetCurrency, rates, inheritedSource, seen));
        return;
    }

    const sourceCurrency = sourceCurrencyOf(value, inheritedSource);

    Object.keys(value).forEach((key) => {
        const item = value[key];
        if (key === 'discountValue' && value.discountType === 'fixed' && typeof item === 'number') {
            value[key] = convertAmount(item, sourceCurrency, targetCurrency, rates);
            return;
        }
        if (key === 'total' && typeof item === 'number' && (value.currency || value.lines || value.unitPrice !== undefined)) {
            value[key] = convertAmount(item, sourceCurrency, targetCurrency, rates);
            return;
        }
        if (MONEY_KEYS.has(key) && typeof item === 'number') {
            value[key] = convertAmount(item, sourceCurrency, targetCurrency, rates);
            return;
        }
        if (key === 'summary' && item && typeof item === 'object') {
            ['room', 'charges', 'taxesAndService', 'addOns', 'discount', 'beforeAddOns', 'total'].forEach((summaryKey) => {
                if (typeof item[summaryKey] === 'number') {
                    item[summaryKey] = convertAmount(item[summaryKey], sourceCurrency, targetCurrency, rates);
                }
            });
            seen.add(item);
            return;
        }
        if (item && typeof item === 'object') {
            convertTree(item, targetCurrency, rates, sourceCurrency, seen);
        }
    });

    if (value.pricing && typeof value.pricing === 'object') value.pricing.currency = targetCurrency;
    if (typeof value.currency === 'string' || value.price !== undefined || value.totalPrice !== undefined || value.priceAfter !== undefined) {
        if (value.price !== undefined || value.totalPrice !== undefined || value.priceAfter !== undefined || typeof value.currency === 'string') {
            value.currency = targetCurrency;
        }
    }
};

const resolveRequestCurrency = (req, { admin = false } = {}) => {
    const requested = normalizeCurrency(
        req?.headers?.currency || req?.headers?.['x-currency'] || req?.query?.currency || req?.body?.currency
    );
    if (requested) return requested;
    if (admin) return BASE_CURRENCY;
    return currencyForLocale(req?.locale);
};

const applyDisplayCurrency = async (payload, localeOrCurrency, options = {}) => {
    if (!payload || typeof payload !== 'object') return payload;
    const target = normalizeCurrency(options.currency)
        || normalizeCurrency(localeOrCurrency)
        || currencyForLocale(localeOrCurrency);
    const rates = await getRates();
    if (!rates) return payload;
    convertTree(payload, target, rates);
    return payload;
};

const convertFilterPriceToUsd = async (amount, locale, adminPrices = false, currency) => {
    const from = normalizeCurrency(currency) || (adminPrices ? BASE_CURRENCY : currencyForLocale(locale));
    return convertSearchPrice(amount, from);
};

const convertPricingToUsd = async (pricing) => {
    if (!pricing || typeof pricing !== 'object') return pricing;
    const from = normalizeCurrency(pricing.currency) || BASE_CURRENCY;
    if (from === BASE_CURRENCY) {
        pricing.currency = BASE_CURRENCY;
        return pricing;
    }
    const rates = await getRates();
    if (!rates) return pricing;
    convertTree(pricing, BASE_CURRENCY, rates, from);
    pricing.currency = BASE_CURRENCY;
    return pricing;
};

const convertTicketsToUsd = async (tickets, fromCurrency) => {
    if (!Array.isArray(tickets)) return tickets;
    const from = normalizeCurrency(fromCurrency) || BASE_CURRENCY;
    if (from === BASE_CURRENCY) return tickets;
    const rates = await getRates();
    if (!rates) return tickets;
    return tickets.map((ticket) => {
        const copy = typeof ticket.toObject === 'function' ? ticket.toObject() : { ...ticket };
        convertTree(copy, BASE_CURRENCY, rates, from);
        return copy;
    });
};

const convertStayToUsd = async (stay, fromCurrency) => {
    if (!stay || typeof stay !== 'object') return stay;
    const from = normalizeCurrency(fromCurrency) || BASE_CURRENCY;
    if (from === BASE_CURRENCY) return stay;
    const rates = await getRates();
    if (!rates) return stay;
    const copy = typeof stay.toObject === 'function' ? stay.toObject() : { ...stay };
    convertTree(copy, BASE_CURRENCY, rates, from);
    return copy;
};

const convertListingDocToUsd = async (doc) => {
    if (!doc) return doc;
    const from = normalizeCurrency(doc.pricing?.currency) || LEGACY_CURRENCY;
    if (from === BASE_CURRENCY) {
        if (doc.pricing) doc.pricing.currency = BASE_CURRENCY;
        return doc;
    }
    const rates = await getRates();
    if (!rates) return doc;

    if (doc.price !== undefined && doc.price !== null) {
        doc.price = convertAmount(doc.price, from, BASE_CURRENCY, rates);
    }
    if (doc.pricing && typeof doc.pricing === 'object') {
        convertTree(doc.pricing, BASE_CURRENCY, rates, from);
        doc.pricing.currency = BASE_CURRENCY;
        if (typeof doc.markModified === 'function') doc.markModified('pricing');
    }
    if (doc.stay) {
        doc.stay = await convertStayToUsd(doc.stay, from);
        if (typeof doc.markModified === 'function') doc.markModified('stay');
    }
    if (Array.isArray(doc.tickets) && doc.tickets.length) {
        doc.tickets = await convertTicketsToUsd(doc.tickets, from);
        if (typeof doc.markModified === 'function') doc.markModified('tickets');
    }
    return doc;
};

const convertSearchPrice = async (amount, fromCurrency) => {
    const rates = await getRates();
    if (!rates) return Number(amount);
    return convertAmount(amount, fromCurrency, BASE_CURRENCY, rates);
};

module.exports = {
    BASE_CURRENCY,
    LEGACY_CURRENCY,
    getRates,
    getUsdPerEgp,
    convertAmount,
    convertEgp,
    currencyForLocale,
    normalizeCurrency,
    resolveRequestCurrency,
    applyDisplayCurrency,
    convertPricingToUsd,
    convertStayToUsd,
    convertTicketsToUsd,
    convertListingDocToUsd,
    convertSearchPrice,
    convertFilterPriceToUsd,
};
