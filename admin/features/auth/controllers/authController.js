const mongoose = require('mongoose');
const admin = require('../../../config/firebase');
const User = require('../../../../src/features/auth/models/userModel');
const Advertisement = require('../../../../src/features/advertisements/models/advertisementModel');
const APIError = require('../../../utils/apiError');
const { generateToken } = require('../../../utils/generateToken');

const LOCAL_ADMIN_ID = '660000000000000000000001';

const defaultAdminEmail = () => (process.env.ADMIN_EMAIL || 'admin@kuba-app.com').toLowerCase().trim();
const defaultAdminPassword = () => process.env.ADMIN_PASSWORD || 'Admin@123456';

const isLocalAdminEmail = (email) => {
    const normalizedEmail = String(email || '').toLowerCase().trim();
    return (
        normalizedEmail === defaultAdminEmail() ||
        normalizedEmail === 'admin@kuba.com' ||
        normalizedEmail === 'admin@admin.com' ||
        normalizedEmail === 'admin'
    );
};

const resolveLoginEmail = (email) => {
    const normalizedEmail = String(email || '').toLowerCase().trim();
    return normalizedEmail === 'admin' ? defaultAdminEmail() : normalizedEmail;
};

const dashboardRoles = new Set(['admin', 'owner', 'advertiser']);

const presentDashboardUser = async (user) => {
    let ownedAds = [];
    if (user.role === 'owner' || user.role === 'advertiser') {
        ownedAds = await Advertisement.find({ owner: user._id })
            .select('_id title image images price pricing active location address city region unitType')
            .lean();
    }

    const userObj = user.toObject ? user.toObject() : { ...user };
    delete userObj.password;

    return {
        ...userObj,
        id: userObj._id || userObj.id,
        ownedAdsCount: ownedAds.length,
        ownedAds,
    };
};

const issueDashboardSession = async (user) => {
    const token = generateToken({
        id: user._id,
        email: user.email,
        role: user.role,
    });

    return {
        token,
        user: await presentDashboardUser(user),
    };
};

const findDashboardUserById = async (userId) => {
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) return null;
    return User.findById(userId).select('+password +active');
};

const resolveAuthenticatedUser = async (req) => {
    const currentId = req.user?._id || req.user?.id;
    let user = await findDashboardUserById(currentId);

    if (!user && req.user?.email) {
        user = await User.findOne({ email: String(req.user.email).toLowerCase().trim() }).select('+password +active');
    }

    return user;
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return next(new APIError('errors.missingFields', 400));
        }

        const normalizedEmail = resolveLoginEmail(email);
        const localAdminLogin = isLocalAdminEmail(email);

        if (mongoose.connection.readyState === 1) {
            let user = await User.findOne({ email: normalizedEmail }).select('+password +active');

            if (!user && localAdminLogin && password === defaultAdminPassword()) {
                user = await User.create({
                    name: 'Super Admin',
                    email: normalizedEmail,
                    password: defaultAdminPassword(),
                    role: 'admin',
                    isEmailVerified: true,
                    active: true,
                });
                user = await User.findById(user._id).select('+password +active');
            }

            if (!user) {
                return next(new APIError('errors.invalidCredentials', 401));
            }

            const isMatch = await user.comparePassword(password);
            if (!isMatch) {
                return next(new APIError('errors.invalidCredentials', 401));
            }

            if (user.active === false) {
                return next(new APIError('errors.userDisabled', 403));
            }

            if (!dashboardRoles.has(user.role)) {
                return next(new APIError('errors.dashboardAccessDenied', 403));
            }

            const session = await issueDashboardSession(user);
            return res.status(200).json({
                status: 'success',
                token: session.token,
                data: { user: session.user },
            });
        }

        if (localAdminLogin && password === defaultAdminPassword()) {
            const token = generateToken({
                id: LOCAL_ADMIN_ID,
                email: normalizedEmail,
                role: 'admin',
            });

            return res.status(200).json({
                status: 'success',
                token,
                data: {
                    user: {
                        id: LOCAL_ADMIN_ID,
                        name: 'Super Admin (Local)',
                        email: normalizedEmail,
                        role: 'admin',
                        provider: 'local',
                    },
                },
            });
        }

        return next(new APIError('errors.invalidCredentials', 401));
    } catch (err) {
        next(err);
    }
};

exports.getMe = async (req, res, next) => {
    try {
        const dbUser = mongoose.connection.readyState === 1
            ? await resolveAuthenticatedUser(req)
            : null;
        const user = dbUser || req.user;

        res.status(200).json({
            status: 'success',
            data: {
                user: await presentDashboardUser(user),
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.updateMe = async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return next(new APIError('errors.somethingWentWrong', 500));
        }

        const user = await resolveAuthenticatedUser(req);
        if (!user) {
            return next(new APIError('errors.userNotFound', 404));
        }

        const { name, phone } = req.body;
        if (name !== undefined) {
            const trimmedName = String(name).trim();
            if (!trimmedName) {
                return next(new APIError('errors.missingFields', 400));
            }
            user.name = trimmedName;
        }
        if (phone !== undefined) {
            user.phone = String(phone).trim() || null;
        }

        await user.save();

        res.status(200).json({
            status: 'success',
            message: req.t ? req.t('messages.profileUpdated') : 'Profile updated',
            data: {
                user: await presentDashboardUser(user),
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.changePassword = async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return next(new APIError('errors.somethingWentWrong', 500));
        }

        const newPassword = req.body.newPassword || req.body.password;
        const confirmPassword = req.body.confirmPassword;
        const currentPassword = req.body.currentPassword;

        if (!newPassword) {
            return next(new APIError('errors.missingFields', 400));
        }
        if (String(newPassword).length < 8) {
            return next(new APIError('errors.passwordTooShort', 400));
        }
        if (confirmPassword !== undefined && confirmPassword !== newPassword) {
            return next(new APIError('errors.passwordsDoNotMatch', 400));
        }

        const user = await resolveAuthenticatedUser(req);
        if (!user) {
            return next(new APIError('errors.userNotFound', 404));
        }

        if (currentPassword) {
            if (!(await user.comparePassword(currentPassword))) {
                return next(new APIError('errors.wrongCurrentPassword', 401));
            }
            if (currentPassword === newPassword) {
                return next(new APIError('errors.samePassword', 400));
            }
        }

        user.password = newPassword;
        await user.save();

        res.status(200).json({
            status: 'success',
            message: req.t ? req.t('messages.passwordChanged') : 'Password changed',
            data: {
                user: await presentDashboardUser(user),
            },
        });
    } catch (err) {
        next(err);
    }
};

const firebaseSocialLogin = (signInProvider) => async (req, res, next) => {
    try {
        const firebaseIdToken = req.body.firebaseIdToken || req.body.idToken;

        if (!firebaseIdToken) {
            return next(new APIError('errors.tokenRequired', 401));
        }

        const decodedToken = await admin.auth().verifyIdToken(firebaseIdToken);
        if (decodedToken.firebase?.sign_in_provider !== signInProvider) {
            return next(new APIError('errors.wrongSignInProvider', 401));
        }

        const provider = signInProvider === 'apple.com' ? 'apple' : 'google';
        const jwtToken = generateToken({
            uid: decodedToken.uid,
            email: decodedToken.email,
            role: 'admin',
            provider,
        });

        res.status(200).json({
            status: 'success',
            token: jwtToken,
            data: {
                uid: decodedToken.uid,
                email: decodedToken.email,
                name: decodedToken.name || null,
                picture: decodedToken.picture || null,
                role: 'admin',
                provider,
            },
        });
    } catch (err) {
        if (
            err.code === 'auth/argument-error' ||
            err.code === 'auth/id-token-expired' ||
            err.code === 'auth/id-token-revoked' ||
            err.code?.startsWith('auth/')
        ) {
            const invalidKey = signInProvider === 'apple.com'
                ? 'errors.invalidAppleToken'
                : 'errors.invalidFirebaseToken';
            return next(new APIError(invalidKey, 401));
        }

        next(err);
    }
};

exports.googleLogin = firebaseSocialLogin('google.com');
exports.appleLogin = firebaseSocialLogin('apple.com');
