const { beds24Config } = require('./config');

const headerValue = (req, names) => {
    const headers = req.headers || {};
    for (const name of names) {
        const value = headers[name] || headers[name.toLowerCase()];
        if (value) return String(value).trim();
    }
    return '';
};

const webhookAuthorized = (req, config = beds24Config()) => {
    if (!config.webhookSecret) return true;
    const provided = headerValue(req, [
        'x-beds24-secret',
        'x-webhook-secret',
        'x-api-key',
    ]);
    if (provided && provided === config.webhookSecret) return true;
    const auth = headerValue(req, ['authorization']);
    if (auth === config.webhookSecret) return true;
    if (auth.toLowerCase().startsWith('bearer ')) {
        return auth.slice(7).trim() === config.webhookSecret;
    }
    return false;
};

module.exports = {
    webhookAuthorized,
};
