const express = require('express');
const mongoose = require('mongoose');
const { SuccessResponse } = require('../../../utils/apiResponse');
const APIError = require('../../../utils/apiError');
const { getImageUrl } = require('../../../utils/imageUrl');
const Advertisement = require('../../advertisements/models/advertisementModel');
const {
    normalizeMapUrl,
    resolveMapUrl,
    resolveCoordinatesFromMapUrl,
} = require('../../../utils/googleMapsUrl');

const router = express.Router();

const PUBLIC_EXCLUDED_STATUSES = ['draft', 'pending', 'archived'];

const listingTitle = (ad, locale) => (
    locale === 'ar' ? (ad.titleAr || ad.title || '') : (ad.title || ad.titleAr || '')
);

const readCoord = (value) => {
    if (value === null || value === undefined || value === '') return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
};

const readPair = (latitudeValue, longitudeValue) => {
    const latitude = readCoord(latitudeValue);
    const longitude = readCoord(longitudeValue);
    if (latitude === null || longitude === null) return null;
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
    return { latitude, longitude };
};

const zoneCenter = (zone) => {
    if (!zone || typeof zone !== 'object') return null;
    return readPair(zone.center?.latitude, zone.center?.longitude);
};

const listingCoordinates = (ad) => (
    readPair(ad.latitude, ad.longitude)
    || zoneCenter(ad.region)
    || zoneCenter(ad.city)
);

router.get('/config', (_req, res) => {
    const apiKey = String(process.env.GOOGLE_MAPS_API_KEY || '').trim();
    return SuccessResponse.ok(res, {
        data: {
            apiKey,
            enabled: Boolean(apiKey),
        },
    });
});

router.get('/data', async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return SuccessResponse.ok(res, {
                results: 0,
                data: { advertisements: [] },
                dbConnected: false,
            });
        }

        const locale = req.locale || 'en';
        const ads = await Advertisement.find({
            active: { $ne: false },
            status: { $nin: PUBLIC_EXCLUDED_STATUSES },
        })
            .select('title titleAr image latitude longitude city region')
            .populate('city', 'center')
            .populate('region', 'center')
            .lean();

        const advertisements = ads.map((ad) => {
            const coordinates = listingCoordinates(ad);
            return {
                id: ad._id,
                title: listingTitle(ad, locale),
                image: ad.image ? (getImageUrl(ad.image) || '') : '',
                latitude: coordinates?.latitude ?? null,
                longitude: coordinates?.longitude ?? null,
            };
        });

        return SuccessResponse.ok(res, {
            results: advertisements.length,
            data: { advertisements },
        });
    } catch (err) {
        return next(err);
    }
});

router.post('/resolve', async (req, res, next) => {
    try {
        const raw = String(req.body?.url || req.body?.mapUrl || '').trim();
        if (!raw) {
            return next(new APIError('validation.invalidMapUrl', 400));
        }

        const mapUrl = normalizeMapUrl(raw);
        if (mapUrl === null) {
            return next(new APIError('validation.invalidMapUrl', 400));
        }

        const resolved = await resolveMapUrl(mapUrl);
        const coordinates = resolved?.coordinates || await resolveCoordinatesFromMapUrl(resolved?.resolvedUrl || mapUrl);

        return SuccessResponse.ok(res, {
            data: {
                mapUrl,
                resolvedUrl: resolved?.resolvedUrl || mapUrl,
                latitude: coordinates?.latitude ?? null,
                longitude: coordinates?.longitude ?? null,
            },
        });
    } catch (err) {
        return next(err);
    }
});

module.exports = router;
