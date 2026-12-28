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

module.exports = {
    normalizeMapUrl,
};
