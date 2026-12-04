const COORD_PATTERNS = [
    /@(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/,
    /[?&](?:q|ll|query)=(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/i,
    /!3d(-?\d{1,3}(?:\.\d+)?)!4d(-?\d{1,3}(?:\.\d+)?)/,
];

const isMapsHost = (url) => {
    const host = url.hostname.toLowerCase();
    if (host === 'maps.app.goo.gl') return true;
    if (host === 'goo.gl' || host === 'www.goo.gl') {
        return url.pathname.toLowerCase().startsWith('/maps');
    }
    if (host === 'maps.google.com' || host.startsWith('maps.google.')) return true;
    if (!/(^|\.)google\.[a-z.]+$/i.test(host)) return false;
    return url.pathname.toLowerCase().includes('/maps')
        || url.searchParams.has('q')
        || url.searchParams.has('ll')
        || url.searchParams.has('query');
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
    for (let i = 0; i < COORD_PATTERNS.length; i += 1) {
        const match = raw.match(COORD_PATTERNS[i]);
        if (!match) continue;
        const latitude = Number(match[1]);
        const longitude = Number(match[2]);
        if (latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180) {
            return { latitude, longitude };
        }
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

module.exports = {
    normalizeMapUrl,
    coordinatesFromMapUrl,
    fillCoordinatesFromMapUrl,
};
