const crypto = require('crypto');
const User = require('../auth/models/userModel');

const CHANNEL_EMAIL = 'beds24.sync@kuba.internal';

const getChannelUser = async () => {
    const existing = await User.findOne({ email: CHANNEL_EMAIL });
    if (existing) return existing;
    return User.create({
        name: 'Beds24 Channel',
        email: CHANNEL_EMAIL,
        password: crypto.randomBytes(24).toString('hex'),
        role: 'user',
        provider: 'local',
        isEmailVerified: true,
        language: 'en',
    });
};

module.exports = {
    CHANNEL_EMAIL,
    getChannelUser,
};
