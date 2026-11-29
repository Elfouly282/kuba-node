/**
 * Translate every Arabic string already stored in the database.
 * English fields are filled on the documents. Every other configured
 * language is stored in the translation cache and reused by the app.
 *
 * Usage: node scripts/backfill-translations.js
 *        node scripts/backfill-translations.js --count
 */
const dns = require('dns');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const logFile = path.join(__dirname, 'backfill-translations.log');
const log = (message) => {
    fs.appendFileSync(logFile, `${new Date().toISOString()} ${message}\n`);
    console.log(message);
};

try {
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (_) { }

const envFile = dotenv.config({ path: path.join(__dirname, '..', '.env') });
if (envFile.error) {
    dotenv.config({ path: path.join(__dirname, '..', 'config.env') });
}

const {
    WORLD_LANGS,
    hasArabic,
    translateText,
    isQuotaBlocked,
} = require('../utils/translationService');

const SKIP = new Set(['storedtranslations', 'exchangerates']);

const collect = (value, pathParts, bag) => {
    if (Array.isArray(value)) {
        value.forEach((item, index) => collect(item, pathParts.concat(String(index)), bag));
        return;
    }
    if (!value || typeof value !== 'object' || value instanceof Date || value._bsontype) return;

    Object.entries(value).forEach(([key, item]) => {
        if (key === '_id' || key === '__v') return;
        const next = pathParts.concat(key);
        if (key.endsWith('Ar') && key.length > 2) {
            const base = key.slice(0, -2);
            const enKey = Object.prototype.hasOwnProperty.call(value, base) ? base : `${base}En`;
            if (typeof item === 'string' && hasArabic(item)) {
                const arabic = item.trim();
                bag.strings.add(arabic);
                bag.fields.push({
                    arPath: next.join('.'),
                    enPath: pathParts.concat(enKey).join('.'),
                    arabic,
                    english: String(value[enKey] || '').trim(),
                });
            } else if (Array.isArray(item)) {
                item.forEach((entry, index) => {
                    if (typeof entry !== 'string' || !hasArabic(entry)) return;
                    const arabic = entry.trim();
                    bag.strings.add(arabic);
                    bag.arrays.push({
                        arPath: `${next.join('.')}.${index}`,
                        enPath: `${pathParts.concat(enKey).join('.')}.${index}`,
                        arabic,
                    });
                });
            }
        } else if (typeof item === 'string' && hasArabic(item) && !key.endsWith('En')) {
            const arabic = item.trim();
            const arKey = `${key}Ar`;
            bag.strings.add(arabic);
            if (!String(value[arKey] || '').trim()) {
                bag.orphans.push({
                    enPath: next.join('.'),
                    arPath: pathParts.concat(arKey).join('.'),
                    arabic,
                });
            }
        }
        if (item && typeof item === 'object') collect(item, next, bag);
    });
};

const needsEnglish = (english, arabic) => !english || english === arabic || hasArabic(english);

const main = async () => {
    const countOnly = process.argv.includes('--count');
    if (!process.env.DB_URI) throw new Error('DB_URI is missing');

    await mongoose.connect(process.env.DB_URI, { serverSelectionTimeoutMS: 15000 });
    const collections = (await mongoose.connection.db.listCollections().toArray())
        .map((item) => item.name)
        .filter((name) => !SKIP.has(name) && !name.startsWith('system.'));

    const docs = [];
    for (const name of collections) {
        const rows = await mongoose.connection.collection(name).find({}).toArray();
        rows.forEach((row) => {
            const bag = { strings: new Set(), fields: [], arrays: [], orphans: [] };
            collect(row, [], bag);
            if (bag.strings.size) {
                docs.push({ name, id: row._id, ...bag });
            }
        });
    }

    const strings = [...new Set(docs.flatMap((doc) => [...doc.strings]))];
    const chars = strings.reduce((sum, text) => sum + text.length, 0);
    log(`Collections: ${collections.length}`);
    log(`Documents with Arabic: ${docs.length}`);
    log(`Unique Arabic texts: ${strings.length}`);
    log(`Arabic characters: ${chars}`);
    log(`Target languages: ${WORLD_LANGS.length}`);
    if (countOnly) {
        await mongoose.disconnect();
        return;
    }

    let translated = 0;
    let skipped = 0;
    let failed = 0;

    const runPool = async (items, worker) => {
        const queue = [...items];
        const runners = Array.from({ length: Math.min(4, queue.length) }, async () => {
            while (queue.length && !isQuotaBlocked()) {
                const item = queue.shift();
                await worker(item);
            }
        });
        await Promise.all(runners);
    };

    for (const lang of WORLD_LANGS) {
        if (isQuotaBlocked()) break;
        log(`language ${lang}`);
        await runPool(strings, async (text) => {
            if (isQuotaBlocked()) return;
            const result = await translateText(text, lang, 'ar');
            if (!result) {
                failed += 1;
                log(`FAILED ${lang}: ${text.slice(0, 80)}`);
            } else if (result === text) {
                skipped += 1;
            } else {
                translated += 1;
            }
        });
        log(`language ${lang} done. translated=${translated} failed=${failed} skipped=${skipped} quota=${isQuotaBlocked()}`);
    }

    let updatedDocs = 0;
    {
        for (const doc of docs) {
            const $set = {};
            doc.fields.forEach((field) => {
                if (!needsEnglish(field.english, field.arabic)) return;
                const english = require('../utils/translationService').lookupSync(field.arabic, 'ar', 'en');
                if (english) $set[field.enPath] = english;
            });
            doc.orphans.forEach((field) => {
                const english = require('../utils/translationService').lookupSync(field.arabic, 'ar', 'en');
                if (english) {
                    $set[field.enPath] = english;
                    $set[field.arPath] = field.arabic;
                }
            });
            for (const field of doc.arrays) {
                const english = require('../utils/translationService').lookupSync(field.arabic, 'ar', 'en');
                if (english) $set[field.enPath] = english;
            }
            if (!Object.keys($set).length) continue;
            await mongoose.connection.collection(doc.name).updateOne({ _id: doc.id }, { $set });
            updatedDocs += 1;
        }
    }

    log(`Done. translated=${translated} failed=${failed} skipped=${skipped} docsUpdated=${updatedDocs} quotaBlocked=${isQuotaBlocked()}`);
    await mongoose.disconnect();
};

main().catch(async (err) => {
    console.error(err);
    try { await mongoose.disconnect(); } catch (_) { }
    process.exit(1);
});
