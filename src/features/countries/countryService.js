const mongoose = require('mongoose');
const Country = require('./models/countryModel');
const City = require('../cities/models/cityModel');
const APIError = require('../../utils/apiError');

const DEFAULT_COUNTRY = {
    name: 'Egypt',
    nameAr: 'مصر',
    code: 'EG',
    active: true,
    order: 0,
};

let ensurePromise = null;

const dropLegacyCityNameIndex = async () => {
    try {
        const indexes = await City.collection.indexes();
        const legacy = indexes.find((index) => index.name === 'name_1' && index.unique);
        if (legacy) await City.collection.dropIndex('name_1');
    } catch (_) {
        // Collection may not exist yet on a fresh database.
    }
};

const ensureDefaultCountry = async () => {
    if (mongoose.connection.readyState !== 1) return null;
    if (ensurePromise) return ensurePromise;

    ensurePromise = (async () => {
        await dropLegacyCityNameIndex();

        let country = await Country.findOne({
            $or: [{ code: 'EG' }, { name: 'Egypt' }, { nameAr: 'مصر' }],
        });

        if (!country) {
            country = await Country.create(DEFAULT_COUNTRY);
        }

        if (country.name !== DEFAULT_COUNTRY.name || country.nameAr !== DEFAULT_COUNTRY.nameAr || country.code !== DEFAULT_COUNTRY.code) {
            await Country.updateOne(
                { _id: country._id },
                { $set: { name: DEFAULT_COUNTRY.name, nameAr: DEFAULT_COUNTRY.nameAr, code: DEFAULT_COUNTRY.code } }
            );
            country.name = DEFAULT_COUNTRY.name;
            country.nameAr = DEFAULT_COUNTRY.nameAr;
            country.code = DEFAULT_COUNTRY.code;
        }

        await City.updateMany(
            {
                $or: [
                    { country: null },
                    { country: { $exists: false } },
                ],
            },
            { $set: { country: country._id } }
        );

        return country;
    })().finally(() => {
        ensurePromise = null;
    });

    return ensurePromise;
};

const readCountryId = (value) => {
    const id = value == null ? '' : String(value).trim();
    if (!id || id === 'null') return null;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new APIError('errors.invalidCountryId', 400);
    }
    return id;
};

const resolveCountryId = async (raw, { fallbackToDefault = true } = {}) => {
    await ensureDefaultCountry();
    const id = readCountryId(raw);
    if (!id) {
        if (!fallbackToDefault) return null;
        const fallback = await ensureDefaultCountry();
        return fallback ? fallback._id : null;
    }

    const country = await Country.findById(id).select('_id active');
    if (!country) throw new APIError('errors.countryNotFound', 404);
    return country._id;
};

const formatCountryRef = (value) => {
    if (!value) return null;
    if (typeof value === 'object' && (value._id || value.id)) {
        return {
            id: String(value._id || value.id),
            name: value.name || '',
            nameAr: value.nameAr || '',
            code: value.code || '',
            image: value.image || '',
        };
    }
    return String(value);
};

module.exports = {
    DEFAULT_COUNTRY,
    ensureDefaultCountry,
    readCountryId,
    resolveCountryId,
    formatCountryRef,
};
