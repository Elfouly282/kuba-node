const express = require('express');
const { SuccessResponse } = require('../../../utils/apiResponse');
const APIError = require('../../../utils/apiError');
const {
    normalizeMapUrl,
    resolveMapUrl,
    resolveCoordinatesFromMapUrl,
} = require('../../../utils/googleMapsUrl');

const router = express.Router();

router.get('/config', (_req, res) => {
    const apiKey = String(process.env.GOOGLE_MAPS_API_KEY || '').trim();
    return SuccessResponse.ok(res, {
        data: {
            apiKey,
            enabled: Boolean(apiKey),
        },
    });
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
