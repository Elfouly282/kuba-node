const text = (value, fallback = '') => {
    const raw = value === undefined || value === null ? '' : String(value).trim();
    return raw || fallback;
};

const flag = (value, fallback = false) => {
    const raw = text(value).toLowerCase();
    if (!raw) return fallback;
    return raw === '1' || raw === 'true' || raw === 'yes' || raw === 'on';
};

const beds24Config = () => ({
    baseUrl: text(process.env.BEDS24_BASE_URL, 'https://beds24.com/api/v2').replace(/\/$/, ''),
    inviteCode: text(process.env.BEDS24_INVITE_CODE),
    refreshToken: text(process.env.BEDS24_REFRESH_TOKEN),
    webhookSecret: text(process.env.BEDS24_WEBHOOK_SECRET),
    enabled: flag(process.env.BEDS24_ENABLED, true),
    live: flag(process.env.BEDS24_LIVE, false),
});

const isConfigured = (config = beds24Config()) => Boolean(config.refreshToken || config.inviteCode);

module.exports = {
    beds24Config,
    isConfigured,
};
