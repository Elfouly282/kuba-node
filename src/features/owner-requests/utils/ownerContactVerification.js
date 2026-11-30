const crypto = require('crypto');
const ms = require('ms');

const hashToken = (value) => crypto.createHash('sha256').update(String(value)).digest('hex');

const otpExpiresAt = () => new Date(Date.now() + (ms(process.env.OWNER_LISTING_OTP_EXPIRE || '10m') || ms('10m')));

const verificationExpiresAt = () =>
    new Date(Date.now() + (ms(process.env.OWNER_LISTING_VERIFY_EXPIRE || '30m') || ms('30m')));

const generateOtp = () => String(crypto.randomInt(100000, 1000000));

const generateVerificationToken = () => crypto.randomBytes(32).toString('base64url');

const normalizeContactEmail = (email) => String(email || '').toLowerCase().trim();

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

module.exports = {
    hashToken,
    otpExpiresAt,
    verificationExpiresAt,
    generateOtp,
    generateVerificationToken,
    normalizeContactEmail,
    isValidEmail,
};