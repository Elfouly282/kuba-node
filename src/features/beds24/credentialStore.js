const Beds24Credential = require('./models/beds24CredentialModel');

const loadCredentials = async () => {
    const doc = await Beds24Credential.findOne({ key: 'default' }).select('+refreshToken +accessToken');
    if (!doc) return null;
    return {
        refreshToken: doc.refreshToken || '',
        accessToken: doc.accessToken || '',
        accessTokenExpiresAt: doc.accessTokenExpiresAt,
    };
};

const saveCredentials = async ({ refreshToken, accessToken, expiresIn }) => {
    const update = {};
    if (refreshToken) update.refreshToken = refreshToken;
    if (accessToken) {
        update.accessToken = accessToken;
        update.accessTokenExpiresAt = new Date(Date.now() + ((Number(expiresIn) || 3600) - 60) * 1000);
    }
    return Beds24Credential.findOneAndUpdate(
        { key: 'default' },
        { $set: update },
        { new: true, upsert: true, setDefaultsOnInsert: true }
    );
};

const hasStoredRefreshToken = async () => {
    const doc = await Beds24Credential.findOne({ key: 'default' }).select('+refreshToken');
    return Boolean(doc?.refreshToken);
};

module.exports = {
    loadCredentials,
    saveCredentials,
    hasStoredRefreshToken,
};
