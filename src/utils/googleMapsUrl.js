const COORD_PATTERNS = [
    /!3d(-?\d{1,3}(?:\.\d+)?)!4d(-?\d{1,3}(?:\.\d+)?)/,
    /!2d(-?\d{1,3}(?:\.\d+)?)!3d(-?\d{1,3}(?:\.\d+)?)/,
    /@(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/,
    /[?&](?:q|ll|query|destination|center|sll)=(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/i,
    /\/(?:maps\/)?(?:search|place|dir)\/(-?\d{1,3}(?:\.\d+)?),\s*\+?(-?\d{1,3}(?:\.\d+)?)/i,
    /\[null,null,(-?\d{1,3}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)\]/,
];

const MAX_REDIRECTS = 8;
const FETCH_TIMEOUT_MS = 8000;

const isGoogleHost = (host) => /(^|\.)google\.[a-z.]+$/i.test(host) || host === 'maps.google.com' || host.startsWith('maps.google.');

const isMapsHost = (url) => {
    const host = url.hostname.toLowerCase();
    if (host === 'maps.app.goo.gl') return true;
    if (host === 'goo.gl' || host === 'www.goo.gl') {
        return url.pathname.toLowerCase().startsWith('/maps');
    }
    if (host === 'maps.google.com' || host.startsWith('maps.google.')) return true;
    if (!isGoogleHost(host)) return false;
    return url.pathname.toLowerCase().includes('/maps')
        || url.searchParams.has('q')
        || url.searchParams.has('ll')
        || url.searchParams.has('query');
};

const isAllowedResolveHost = (url) => {
    const host = url.hostname.toLowerCase();
    if (host === 'maps.app.goo.gl' || host === 'goo.gl' || host === 'www.goo.gl') return true;
    if (host === 'consent.google.com' || host === 'consent.youtube.com') return true;
    if (host === 'maps.google.com' || host.startsWith('maps.google.')) return true;
    return isGoogleHost(host);
};

const parseCoordinatePair = (latitude, longitude, swapped = false) => {
    const lat = Number(swapped ? longitude : latitude);
    const lng = Number(swapped ? latitude : longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
    return { latitude: lat, longitude: lng };
};

const normalizeMapUrl = (value) => {
    const raw = String(value || '').trim();
    if (!raw) return '';
    let url;
    try {
        url = new URL(raw);
    } catch (_) {
        return null;
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (!isMapsHost(url)) return null;
    return url.toString();
};

const coordinatesFromMapUrl = (value) => {
    const raw = String(value || '');
    if (!raw) return null;

    for (let i = 0; i < COORD_PATTERNS.length; i += 1) {
        const match = raw.match(COORD_PATTERNS[i]);
        if (!match) continue;
        const swapped = COORD_PATTERNS[i].source.startsWith('!2d');
        const coords = parseCoordinatePair(match[1], match[2], swapped);
        if (coords) return coords;
    }
    return null;
};

const fillCoordinatesFromMapUrl = (mapUrl, latitude, longitude) => {
    const coords = mapUrl ? coordinatesFromMapUrl(mapUrl) : null;
    if (!coords) return { latitude, longitude };
    return {
        latitude: latitude === null || latitude === undefined ? coords.latitude : latitude,
        longitude: longitude === null || longitude === undefined ? coords.longitude : longitude,
    };
};

const fetchWithTimeout = async (url) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
        return await fetch(url, {
            method: 'GET',
            redirect: 'manual',
            signal: controller.signal,
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; KubaMapsResolver/1.0)',
                Accept: 'text/html,application/xhtml+xml',
            },
        });
    } finally {
        clearTimeout(timer);
    }
};

const resolveMapUrl = async (value) => {
    const normalized = normalizeMapUrl(value);
    if (!normalized) return null;

    let current = normalized;
    const seen = new Set();
    let body = '';

    for (let hop = 0; hop < MAX_REDIRECTS; hop += 1) {
        if (seen.has(current)) break;
        seen.add(current);

        let parsed;
        try {
            parsed = new URL(current);
        } catch (_) {
            return { mapUrl: normalized, resolvedUrl: current, body };
        }
        if (!isAllowedResolveHost(parsed)) {
            return { mapUrl: normalized, resolvedUrl: current, body };
        }

        const direct = coordinatesFromMapUrl(current);
        if (direct && parsed.hostname.toLowerCase() !== 'maps.app.goo.gl') {
            return { mapUrl: normalized, resolvedUrl: current, body, coordinates: direct };
        }

        let response;
        try {
            response = await fetchWithTimeout(current);
        } catch (_) {
            return { mapUrl: normalized, resolvedUrl: current, body, coordinates: direct };
        }

        const location = response.headers.get('location');
        if (location && response.status >= 300 && response.status < 400) {
            current = new URL(location, current).toString();
            continue;
        }

        try {
            body = await response.text();
        } catch (_) {
            body = '';
        }
        break;
    }

    const coordinates = coordinatesFromMapUrl(current) || coordinatesFromMapUrl(body);
    return { mapUrl: normalized, resolvedUrl: current, body, coordinates };
};

const resolveCoordinatesFromMapUrl = async (value) => {
    const direct = coordinatesFromMapUrl(value);
    if (direct) return direct;
    const resolved = await resolveMapUrl(value);
    return resolved?.coordinates || null;
};

const fillCoordinatesFromMapUrlAsync = async (mapUrl, latitude, longitude) => {
    const hasLat = latitude !== null && latitude !== undefined;
    const hasLng = longitude !== null && longitude !== undefined;
    if (hasLat && hasLng) return { latitude, longitude };
    const coords = mapUrl ? await resolveCoordinatesFromMapUrl(mapUrl) : null;
    if (!coords) return { latitude, longitude };
    return {
        latitude: latitude === null || latitude === undefined ? coords.latitude : latitude,
        longitude: longitude === null || longitude === undefined ? coords.longitude : longitude,
    };
};

module.exports = {
    normalizeMapUrl,
    coordinatesFromMapUrl,
    fillCoordinatesFromMapUrl,
    resolveMapUrl,
    resolveCoordinatesFromMapUrl,
    fillCoordinatesFromMapUrlAsync,
};
