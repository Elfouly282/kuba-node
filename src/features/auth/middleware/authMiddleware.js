const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const APIError = require('../../../utils/apiError');
const { decompressId } = require('../../../utils/generateToken');
const { normalizeLocale } = require('../../../../utils/i18n');

const rememberLanguage = (req) => {
    const chosen = normalizeLocale(req.headers.lang || req.headers['x-lang']);
    if (chosen !== 'ar' && chosen !== 'en') return;
    const user = req.user;
    if (!user?._id || !mongoose.Types.ObjectId.isValid(user._id) || user.language === chosen) return;
    user.language = chosen;
    User.updateOne({ _id: user._id }, { language: chosen }).catch((err) => {
        console.error('Could not save user language:', err.message);
    });
};

const protect = async (req, _res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
        return next(new APIError('errors.tokenRequired', 401));
    }

    const token = authHeader.split(' ')[1];

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        const key = err.name === 'TokenExpiredError' ? 'errors.tokenExpired' : 'errors.invalidToken';
        return next(new APIError(key, 401));
    }

    if (decoded.id) {
        const userId = decompressId(decoded.id);
        let user = null;
        if (mongoose.Types.ObjectId.isValid(userId) && String(userId) !== '660000000000000000000001') {
            user = await User.findById(userId).select('+active').populate('country', 'name nameAr code image').populate('city', 'name nameAr image').populate('region', 'name nameAr');
        }
        if (!user && decoded.role === 'admin' && decoded.email) {
            user = await User.findOne({ email: String(decoded.email).toLowerCase().trim() })
                .select('+active')
                .populate('country', 'name nameAr code image')
                .populate('city', 'name nameAr image')
                .populate('region', 'name nameAr');
        }
        if (!user && decoded.role === 'admin' && mongoose.connection.readyState !== 1) {
            req.user = {
                _id: '660000000000000000000001',
                name: 'Super Admin (Local)',
                email: decoded.email || 'admin@kuba-app.com',
                role: 'admin',
                provider: 'local',
            };
            return next();
        }
        if (!user) return next(new APIError('errors.userNotFound', 401));
        if (user.active === false) return next(new APIError('errors.userDisabled', 403));
        if (user.provider === 'local' && !user.isEmailVerified) {
            return next(new APIError('errors.emailNotVerified', 403));
        }
        req.user = user;
        rememberLanguage(req);
        return next();
    }

    if (decoded.uid) {
        let user = await User.findOne({ firebaseUid: decoded.uid })
            .setOptions({ includeInactive: true })
            .select('+active')
            .populate('country', 'name nameAr code image')
            .populate('city', 'name nameAr image')
            .populate('region', 'name nameAr');

        if (user?.active === false) return next(new APIError('errors.userDisabled', 403));

        if (!user) {
            try {
                const { upsertSocialUser } = require('../controllers/authController');
                const admin = require('../../../../admin/config/firebase');
                const fbUser = await admin.auth().getUser(decoded.uid);
                const providerIds = new Set((fbUser.providerData || []).map((entry) => entry.providerId));
                const provider = providerIds.has('apple.com') && !providerIds.has('google.com') ? 'apple' : 'google';
                const saved = await upsertSocialUser({
                    uid: fbUser.uid,
                    email: fbUser.email,
                    name: fbUser.displayName,
                    picture: fbUser.photoURL,
                }, null, provider);
                user = await User.findById(saved._id).populate('country', 'name nameAr code image').populate('city', 'name nameAr image').populate('region', 'name nameAr');
            } catch (err) {
                if (err instanceof APIError) return next(err);
                return next(new APIError('errors.invalidToken', 401));
            }
        }

        if (!user) return next(new APIError('errors.userNotFound', 401));
        req.user = user;
        rememberLanguage(req);
        return next();
    }

    return next(new APIError('errors.invalidToken', 401));
};

const restrictTo = (...roles) => (req, _res, next) => {
    if (!roles.includes(req.user?.role)) {
        return next(new APIError('errors.forbidden', 403));
    }
    next();
};

const maybeAuth = async (req, res, next) => {
    if (!req.headers.authorization?.startsWith('Bearer ')) return next();
    return protect(req, res, (err) => {
        if (err) return next();
        return next();
    });
};

module.exports = { protect, restrictTo, maybeAuth };
