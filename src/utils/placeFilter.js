const mongoose = require('mongoose');
const City = require('../features/cities/models/cityModel');
const Region = require('../features/regions/models/regionModel');
const APIError = require('./apiError');
const { firstQueryId } = require('./queryId');

const nullOrMatch = (field, id) => ({
    $or: [
        { [field]: id },
        { [field]: null },
        { [field]: { $exists: false } },
    ],
});

const placeConditions = ({ cityId, regionId, cityField = 'city', regionField = 'region' } = {}) => {
    const conditions = [];
    if (cityId) conditions.push(nullOrMatch(cityField, cityId));
    if (regionId) conditions.push(nullOrMatch(regionField, regionId));
    return conditions;
};

const applyPlaceFilter = (filter, conditions) => {
    if (!conditions.length) return filter;
    filter.$and = [...(filter.$and || []), ...conditions];
    return filter;
};

const readOptionalPlaceId = (value, errorKey) => {
    const id = firstQueryId(value);
    if (!id) return null;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new APIError(errorKey, 400);
    }
    return id;
};

const readPlaceQuery = (req) => ({
    cityId: readOptionalPlaceId(req.query.city || req.query.cityId, 'errors.invalidCityId'),
    regionId: readOptionalPlaceId(req.query.region || req.query.regionId, 'errors.invalidRegionId'),
});

const resolvePlaceQuery = async (req) => {
    const place = readPlaceQuery(req);
    if (place.regionId && !place.cityId) {
        const region = await Region.findById(place.regionId).select('city');
        if (region?.city) place.cityId = String(region.city);
    }
    return place;
};

const formatPlaceRef = (value) => {
    if (!value) return null;
    if (typeof value === 'object' && (value._id || value.id)) {
        return {
            id: String(value._id || value.id),
            name: value.name || '',
            nameAr: value.nameAr || '',
        };
    }
    return String(value);
};

const resolvePlaceFields = async (body = {}, current = {}) => {
    let city = current.city || null;
    let region = current.region || null;

    if (body.city !== undefined) {
        const rawCity = body.city == null ? '' : String(body.city).trim();
        if (!rawCity || rawCity === 'null') {
            city = null;
        } else {
            if (!mongoose.Types.ObjectId.isValid(rawCity)) {
                throw new APIError('errors.invalidCityId', 400);
            }
            const cityExists = await City.findById(rawCity);
            if (!cityExists) throw new APIError('errors.cityNotFound', 404);
            city = rawCity;
        }
    }

    if (body.region !== undefined) {
        const rawRegion = body.region == null ? '' : String(body.region).trim();
        if (!rawRegion || rawRegion === 'null') {
            region = null;
        } else {
            if (!mongoose.Types.ObjectId.isValid(rawRegion)) {
                throw new APIError('errors.invalidRegionId', 400);
            }
            const regionExists = await Region.findById(rawRegion);
            if (!regionExists) throw new APIError('errors.regionNotFound', 404);
            region = rawRegion;
            if (!city && regionExists.city) city = regionExists.city;
        }
    }

    return { city, region };
};

module.exports = {
    nullOrMatch,
    placeConditions,
    applyPlaceFilter,
    readOptionalPlaceId,
    readPlaceQuery,
    resolvePlaceQuery,
    formatPlaceRef,
    resolvePlaceFields,
};
