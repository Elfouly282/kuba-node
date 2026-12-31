const mongoose = require('mongoose');
const Country = require('../models/countryModel');
const City = require('../../cities/models/cityModel');
const Region = require('../../regions/models/regionModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl, getRelativeImagePath, deleteImageFile } = require('../../../utils/imageUrl');
const { applyActiveListFilter, shouldHideInactive, isInactiveDoc } = require('../../../utils/activeFilter');
const { ensureDefaultCountry } = require('../countryService');

const parsePoints = (raw) => {
    if (!raw) return [];
    let arr = raw;
    if (typeof raw === 'string') {
        try {
            arr = JSON.parse(raw);
        } catch (_) {
            return [];
        }
    }
    if (!Array.isArray(arr)) return [];
    return arr
        .map((p) => {
            const lat = p.latitude !== undefined ? Number(p.latitude) : Number(p.lat || p[0]);
            const lng = p.longitude !== undefined ? Number(p.longitude) : Number(p.lng || p[1]);
            if (!isNaN(lat) && !isNaN(lng)) {
                return { latitude: Number(lat.toFixed(6)), longitude: Number(lng.toFixed(6)) };
            }
            return null;
        })
        .filter(Boolean);
};

const formatCountry = (doc, citiesCount = 0) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    if (obj.image) obj.image = getImageUrl(obj.image);
    obj.code = obj.code || '';
    obj.points = Array.isArray(obj.points) ? obj.points : [];
    obj.color = obj.color || '#2D4F2E';
    obj.citiesCount = citiesCount !== undefined ? citiesCount : (Array.isArray(obj.cities) ? obj.cities.length : 0);
    return obj;
};

const formatCity = (doc, regionsCount = 0) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    if (obj.image) obj.image = getImageUrl(obj.image);
    obj.points = Array.isArray(obj.points) ? obj.points : [];
    obj.color = obj.color || '#2D4F2E';
    obj.regionsCount = regionsCount;
    if (obj.country && typeof obj.country === 'object' && obj.country.image) {
        obj.country.image = getImageUrl(obj.country.image);
    }
    return obj;
};

const normalizeCode = (value) => String(value || '').trim().toUpperCase();

exports.formatCountry = formatCountry;

exports.getAll = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            results: 0,
            data: { countries: [] },
            dbConnected: false,
        });
    }

    await ensureDefaultCountry();

    const filter = {};
    applyActiveListFilter(filter, req);

    const rawCountries = await Country.find(filter).sort({ order: 1, createdAt: -1 });
    const cityCounts = await City.aggregate([
        { $group: { _id: '$country', count: { $sum: 1 } } },
    ]);
    const countsMap = {};
    cityCounts.forEach((row) => {
        if (row._id) countsMap[row._id.toString()] = row.count;
    });

    const countries = rawCountries.map((country) => formatCountry(country, countsMap[country._id.toString()] || 0));

    SuccessResponse.ok(res, {
        results: countries.length,
        data: { countries },
    });
};

exports.getOne = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCountryId', 400));
    }

    await ensureDefaultCountry();

    const country = await Country.findById(req.params.id);
    if (!country || (shouldHideInactive(req) && isInactiveDoc(country))) {
        return next(new APIError('errors.countryNotFound', 404));
    }

    const cityFilter = { country: country._id };
    applyActiveListFilter(cityFilter, req);
    const cities = await City.find(cityFilter).sort({ order: 1, createdAt: -1 });

    const regionCounts = await Region.aggregate([
        { $match: { city: { $in: cities.map((city) => city._id) } } },
        { $group: { _id: '$city', count: { $sum: 1 } } },
    ]);
    const countsMap = {};
    regionCounts.forEach((row) => {
        if (row._id) countsMap[row._id.toString()] = row.count;
    });

    SuccessResponse.ok(res, {
        data: {
            country: formatCountry(country, cities.length),
            cities: cities.map((city) => formatCity(city, countsMap[city._id.toString()] || 0)),
        },
    });
};

exports.getCountryCities = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCountryId', 400));
    }

    await ensureDefaultCountry();

    const country = await Country.findById(req.params.id);
    if (!country || (shouldHideInactive(req) && isInactiveDoc(country))) {
        return next(new APIError('errors.countryNotFound', 404));
    }

    const filter = { country: country._id };
    applyActiveListFilter(filter, req);
    const rawCities = await City.find(filter).populate('country', 'name nameAr code image active').sort({ order: 1, createdAt: -1 });

    const regionCounts = await Region.aggregate([
        { $group: { _id: '$city', count: { $sum: 1 } } },
    ]);
    const countsMap = {};
    regionCounts.forEach((row) => {
        if (row._id) countsMap[row._id.toString()] = row.count;
    });

    const cities = rawCities.map((city) => formatCity(city, countsMap[city._id.toString()] || 0));

    SuccessResponse.ok(res, {
        results: cities.length,
        data: {
            country: formatCountry(country, cities.length),
            cities,
        },
    });
};

exports.create = async (req, res, next) => {
    const nameAr = req.body.nameAr ? String(req.body.nameAr).trim() : '';
    const name = (req.body.name ? String(req.body.name).trim() : '') || nameAr;
    if (!name) {
        return next(new APIError('validation.nameRequired', 400));
    }

    let image = '';
    if (req.file) {
        image = `countries/${req.file.filename}`;
    } else if (req.body.image) {
        image = getRelativeImagePath(req.body.image.trim());
    }

    const country = new Country({
        name,
        nameAr,
        code: normalizeCode(req.body.code),
        image,
        active: req.body.active !== undefined ? String(req.body.active) === 'true' : true,
        order: req.body.order !== undefined ? Number(req.body.order) : 0,
        points: parsePoints(req.body.points),
        color: req.body.color ? String(req.body.color).trim() : '#2D4F2E',
    });
    await country.save();

    SuccessResponse.created(res, {
        message: req.t ? req.t('messages.countryCreated') : 'Country created successfully.',
        data: { country: formatCountry(country, 0) },
    });
};

exports.update = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCountryId', 400));
    }

    const country = await Country.findById(req.params.id);
    if (!country) {
        return next(new APIError('errors.countryNotFound', 404));
    }

    if (req.body.name !== undefined || req.body.nameAr !== undefined) {
        const trimmedName = req.body.name ? String(req.body.name).trim() : '';
        const trimmedAr = req.body.nameAr !== undefined ? String(req.body.nameAr || '').trim() : country.nameAr;
        const nextName = trimmedName || trimmedAr;
        if (!nextName) {
            return next(new APIError('validation.nameRequired', 400));
        }
        if (req.body.name !== undefined) country.name = nextName;
        if (req.body.nameAr !== undefined) country.nameAr = trimmedAr;
    }

    if (req.body.code !== undefined) {
        country.code = normalizeCode(req.body.code);
    }

    if (req.body.active !== undefined) {
        country.active = String(req.body.active) === 'true';
    }

    if (req.body.order !== undefined) {
        country.order = Number(req.body.order);
    }

    if (req.body.color !== undefined) {
        country.color = String(req.body.color).trim() || '#2D4F2E';
    }

    if (req.body.points !== undefined) {
        country.points = parsePoints(req.body.points);
        country.markModified('points');
    }

    if (req.file) {
        deleteImageFile(country.image);
        country.image = `countries/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
        const trimmedImage = String(req.body.image || '').trim();
        if (trimmedImage !== country.image) {
            deleteImageFile(country.image);
            country.image = getRelativeImagePath(trimmedImage);
        }
    }

    await country.save();

    const citiesCount = await City.countDocuments({ country: country._id });

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.countryUpdated') : 'Country updated successfully.',
        data: { country: formatCountry(country, citiesCount) },
    });
};

exports.remove = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidCountryId', 400));
    }

    const country = await Country.findById(req.params.id);
    if (!country) {
        return next(new APIError('errors.countryNotFound', 404));
    }

    const citiesCount = await City.countDocuments({ country: country._id });
    if (citiesCount > 0) {
        return next(new APIError('errors.countryHasCities', 400));
    }

    deleteImageFile(country.image);
    await country.deleteOne();

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.countryDeleted') : 'Country deleted successfully.',
    });
};
