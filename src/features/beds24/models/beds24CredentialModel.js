const mongoose = require('mongoose');

const beds24CredentialSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            default: 'default',
            unique: true,
        },
        refreshToken: {
            type: String,
            default: '',
            select: false,
        },
        accessToken: {
            type: String,
            default: '',
            select: false,
        },
        accessTokenExpiresAt: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Beds24Credential', beds24CredentialSchema);
