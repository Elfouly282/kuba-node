const { beds24Config, isConfigured } = require('./config');
const { loadCredentials, saveCredentials, hasStoredRefreshToken } = require('./credentialStore');

let cachedToken = '';
let tokenExpiresAt = 0;
let storedRefreshToken = '';

const jsonSafe = async (response) => {
    const text = await response.text();
    if (!text) return {};
    try {
        return JSON.parse(text);
    } catch (_) {
        return { raw: text };
    }
};

const request = async (path, { method = 'GET', headers = {}, body, config } = {}) => {
    const cfg = config || beds24Config();
    const url = `${cfg.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
    const init = { method, headers: { accept: 'application/json', ...headers } };
    if (body !== undefined) {
        init.headers['content-type'] = 'application/json';
        init.body = JSON.stringify(body);
    }
    const response = await fetch(url, init);
    const data = await jsonSafe(response);
    if (!response.ok) {
        const error = new Error(data.message || data.error || `Beds24 ${response.status}`);
        error.statusCode = response.status;
        error.payload = data;
        throw error;
    }
    return data;
};

const exchangeInviteCode = async (code, config = beds24Config()) => {
    const data = await request('/authentication/setup', {
        config,
        headers: { code: code || config.inviteCode },
    });
    if (data.refreshToken) storedRefreshToken = data.refreshToken;
    if (data.token) {
        cachedToken = data.token;
        tokenExpiresAt = Date.now() + ((Number(data.expiresIn) || 86400) - 60) * 1000;
    }
    await saveCredentials({
        refreshToken: data.refreshToken,
        accessToken: data.token,
        expiresIn: data.expiresIn,
    });
    return data;
};

const accessToken = async (config = beds24Config()) => {
    if (cachedToken && Date.now() < tokenExpiresAt) return cachedToken;

    const stored = await loadCredentials();
    if (stored?.accessToken && stored.accessTokenExpiresAt && stored.accessTokenExpiresAt.getTime() > Date.now()) {
        cachedToken = stored.accessToken;
        tokenExpiresAt = stored.accessTokenExpiresAt.getTime();
        if (stored.refreshToken) storedRefreshToken = stored.refreshToken;
        return cachedToken;
    }

    const refresh = storedRefreshToken || stored?.refreshToken || config.refreshToken;
    if (!refresh) {
        if (config.inviteCode) {
            const setup = await exchangeInviteCode(config.inviteCode, config);
            return setup.token;
        }
        throw new Error('Beds24 refresh token is missing');
    }
    const data = await request('/authentication/token', {
        config,
        headers: { refreshToken: refresh },
    });
    cachedToken = data.token;
    tokenExpiresAt = Date.now() + ((Number(data.expiresIn) || 3600) - 60) * 1000;
    storedRefreshToken = refresh;
    await saveCredentials({
        refreshToken: refresh,
        accessToken: data.token,
        expiresIn: data.expiresIn,
    });
    return cachedToken;
};

const authed = async (path, options = {}) => {
    const config = options.config || beds24Config();
    const token = await accessToken(config);
    return request(path, {
        ...options,
        config,
        headers: { token, ...(options.headers || {}) },
    });
};

const canCallLive = async (config = beds24Config()) => {
    if (!config.enabled) return false;
    if (isConfigured(config) || storedRefreshToken) return true;
    return hasStoredRefreshToken();
};

const getProperties = (params = {}) => {
    const query = new URLSearchParams({ includeAllRooms: 'true', ...params }).toString();
    return authed(`/properties?${query}`);
};

const getBookings = (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return authed(`/bookings${query ? `?${query}` : ''}`);
};

const postBookings = (items) => authed('/bookings', { method: 'POST', body: items });

const getCalendar = ({ roomId, startDate, endDate }) => {
    const query = new URLSearchParams({
        roomId: String(roomId),
        startDate,
        endDate,
        includePrices: 'true',
        includeNumAvail: 'true',
        includeOverrides: 'true',
        includeMinStay: 'true',
    }).toString();
    return authed(`/inventory/rooms/calendar?${query}`);
};

const postCalendar = (items) => authed('/inventory/rooms/calendar', { method: 'POST', body: items });

const getAvailability = ({ roomId, startDate, endDate }) => {
    const query = new URLSearchParams({
        roomId: String(roomId),
        startDate,
        endDate,
    }).toString();
    return authed(`/inventory/rooms/availability?${query}`);
};

const getOffers = (params) => {
    const query = new URLSearchParams(params).toString();
    return authed(`/inventory/rooms/offers?${query}`);
};

module.exports = {
    canCallLive,
    exchangeInviteCode,
    accessToken,
    getProperties,
    getBookings,
    postBookings,
    getCalendar,
    postCalendar,
    getAvailability,
    getOffers,
};
