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
            latitude: { $ne: null },
            longitude: { $ne: null },
        })
            .select('title titleAr image latitude longitude')
            .lean();

        const advertisements = [];
        ads.forEach((ad) => {
            const latitude = Number(ad.latitude);
            const longitude = Number(ad.longitude);
            if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;

            advertisements.push({
                id: ad._id,
                title: listingTitle(ad, locale),
                image: ad.image ? (getImageUrl(ad.image) || '') : '',
                latitude,
                longitude,
            });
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
