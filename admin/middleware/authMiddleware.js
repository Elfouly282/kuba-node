const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../../src/features/auth/models/userModel');
const APIError = require('../utils/apiError');
const { decompressId } = require('../utils/generateToken');

const LOCAL_ADMIN_ID = '660000000000000000000001';
const dashboardRoles = new Set(['admin', 'owner', 'advertiser']);

const fakeLocalAdmin = (decoded) => ({
    _id: LOCAL_ADMIN_ID,
    name: 'Super Admin (Local)',
    email: decoded.email || 'admin@kuba-app.com',
    role: 'admin',
    provider: 'local',
});

const loadDashboardUser = async (decoded) => {
    if (mongoose.connection.readyState !== 1) return null;

    if (decoded.id) {
        const userId = decompressId(decoded.id);
        if (mongoose.Types.ObjectId.isValid(userId) && String(userId) !== LOCAL_ADMIN_ID) {
            const user = await User.findById(userId).select('+active');
            if (user) return user;
        }
    }

    if (decoded.email) {
        return User.findOne({ email: String(decoded.email).toLowerCase().trim() }).select('+active');
    }

    return null;
};

const attachDashboardUser = async (decoded) => {
    const user = await loadDashboardUser(decoded);
    if (user) {
        if (user.active === false) {
            return { error: new APIError('errors.userDisabled', 403) };
        }
        if (!dashboardRoles.has(user.role)) {
            return { error: new APIError('errors.forbidden', 403) };
        }
        return { user };
    }

    if (decoded.role === 'admin' && mongoose.connection.readyState !== 1) {
        return { user: fakeLocalAdmin(decoded) };
    }

    return { error: new APIError('errors.userNotFound', 401) };
};

const protectAdmin = async (req, _res, next) => {
    let token = null;

    if (req.headers.authorization?.startsWith('Bearer ')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.query?.token) {
        token = req.query.token;
    }

    if (!token) {
        return next(new APIError('errors.tokenRequired', 401));
    }

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        const key = err.name === 'TokenExpiredError' ? 'errors.tokenExpired' : 'errors.invalidToken';
        return next(new APIError(key, 401));
    }

    if (decoded.id) {
        const result = await attachDashboardUser(decoded);
        if (result.user) {
            req.user = result.user;
            return next();
        }
        return next(result.error);
    }

    if (decoded.uid) {
        req.user = {
            _id: decompressId(decoded.uid),
            uid: decoded.uid,
            email: decoded.email,
            role: 'admin',
            provider: decoded.provider === 'apple' ? 'apple' : 'google',
        };
        return next();
    }

    return next(new APIError('errors.invalidToken', 401));
};

const requireAdmin = (req, _res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return next(new APIError('errors.forbidden', 403));
    }
    next();
};

const restrictTo = (...roles) => (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return next(new APIError('errors.forbidden', 403));
    }
    next();
};

const maybeAuth = async (req, _res, next) => {
    let token = null;

    if (req.headers.authorization?.startsWith('Bearer ')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.query?.token) {
        token = req.query.token;
    }

    if (!token) return next();

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (_) {
        return next();
    }

    if (decoded.id) {
        try {
            const result = await attachDashboardUser(decoded);
            if (result.user) req.user = result.user;
        } catch (_) {}
        return next();
    }

    next();
};

module.exports = { protectAdmin, requireAdmin, restrictTo, maybeAuth };
