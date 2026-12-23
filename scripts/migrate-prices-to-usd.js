const dns = require('dns');
const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

try { dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']); } catch (_) { /* ignore */ }
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Advertisement = require('../src/features/advertisements/models/advertisementModel');
const Room = require('../src/features/rooms/models/roomModel');
const { convertListingDocToUsd, getRates } = require('../utils/exchangeRate');

const migrateCollection = async (Model, label) => {
    const docs = await Model.find({}).lean();
    let converted = 0;
    let skipped = 0;
    for (const doc of docs) {
        const before = String(doc.pricing?.currency || 'EGP').toUpperCase();
        if (before === 'USD') {
            skipped += 1;
            continue;
        }
        await convertListingDocToUsd(doc);
        await Model.updateOne(
            { _id: doc._id },
            { $set: { price: doc.price, pricing: doc.pricing, stay: doc.stay } }
        );
        converted += 1;
    }
    return { label, total: docs.length, converted, skipped };
};

const main = async () => {
    await mongoose.connect(process.env.DB_URI, { serverSelectionTimeoutMS: 20000 });
    const rates = await getRates();
    if (!rates?.EGP) {
        throw new Error('Daily USD rates are unavailable');
    }
    const ads = await migrateCollection(Advertisement, 'advertisements');
    const rooms = await migrateCollection(Room, 'rooms');
    console.log(JSON.stringify({
        asOfEgpPerUsd: rates.EGP,
        ads,
        rooms,
    }, null, 2));
    await mongoose.disconnect();
};

main().catch(async (err) => {
    console.error(err);
    try { await mongoose.disconnect(); } catch (_) { /* ignore */ }
    process.exit(1);
});
