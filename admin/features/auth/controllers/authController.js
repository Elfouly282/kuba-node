const crypto = require('crypto');
const ms = require('ms');
const mongoose = require('mongoose');
const admin = require('../../../config/firebase');
const User = require('../../../../src/features/auth/models/userModel');
const Advertisement = require('../../../../src/features/advertisements/models/advertisementModel');
const APIError = require('../../../utils/apiError');
const { generateToken } = require('../../../utils/generateToken');
const { sendPasswordResetOtpEmail } = require('../../../../src/utils/sendEmail');

const hashToken = (token) => crypto.createHash('sha256').update(String(token)).digest('hex');
const randomToken = () => {
    const raw = crypto.randomBytes(32).toString('base64url');
    return { raw, hashed: hashToken(raw) };
};
const expiresIn = (envKey, fallback) =>
    new Date(Date.now() + (ms(process.env[envKey] || fallback) || ms(fallback)));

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

        const { name, phone, contactEmail } = req.body;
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
        if (contactEmail !== undefined) {
            const normalizedContact = String(contactEmail || '').toLowerCase().trim();
            if (normalizedContact && !/^\S+@\S+\.\S+$/.test(normalizedContact)) {
                return next(new APIError('errors.invalidEmail', 400));
            }
            user.contactEmail = normalizedContact || null;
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

const sendResetNotice = (req, res) => res.status(200).json({
    status: 'success',
    message: req.t ? req.t('messages.passwordResetEmailSent') : 'If an account exists, a reset code was sent.',
});

const dashboardResetSelect = (extraSelect = '') =>
    `+password +active +passwordResetOtp +passwordResetOtpExpires +passwordResetToken +passwordResetExpires ${extraSelect}`.trim();

const isEligibleDashboardResetUser = (user) => {
    if (!user || !dashboardRoles.has(user.role) || user.active === false) return false;
    if (user.provider && user.provider !== 'local') return false;
    return true;
};

const findDashboardResetUser = async (email, extraSelect = '') => {
    const normalizedEmail = resolveLoginEmail(email);
    const select = dashboardResetSelect(extraSelect);

    const byLoginEmail = await User.findOne({ email: normalizedEmail }).select(select);
    if (isEligibleDashboardResetUser(byLoginEmail)) return byLoginEmail;

    const byContactEmail = await User.find({
        contactEmail: normalizedEmail,
        role: { $in: [...dashboardRoles] },
    }).select(select);

    const eligible = byContactEmail.filter(isEligibleDashboardResetUser);
    return eligible.length === 1 ? eligible[0] : null;
};

const resetOtpDestination = (user) => {
    const personalEmail = String(user?.contactEmail || '').toLowerCase().trim();
    return personalEmail || user.email;
};

exports.forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body;
        if (!email) {
            return next(new APIError('errors.missingFields', 400));
        }
        if (mongoose.connection.readyState !== 1) {
            return next(new APIError('errors.somethingWentWrong', 500));
        }

        const user = await findDashboardResetUser(email);
        if (!user) {
            return sendResetNotice(req, res);
        }

        const otp = String(crypto.randomInt(100000, 1000000));
        user.passwordResetOtp = hashToken(otp);
        user.passwordResetOtpExpires = expiresIn('PASSWORD_RESET_EXPIRE', '10m');
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        await user.save({ validateBeforeSave: false });

        try {
            await sendPasswordResetOtpEmail(resetOtpDestination(user), user.name, otp, req.locale);
        } catch (emailErr) {
            console.error('[admin forgotPassword] SMTP error:', emailErr);
            user.passwordResetOtp = undefined;
            user.passwordResetOtpExpires = undefined;
            await user.save({ validateBeforeSave: false });
            return next(new APIError('errors.emailSendFailed', 500));
        }

        return sendResetNotice(req, res);
    } catch (err) {
        next(err);
    }
};

exports.verifyResetOtp = async (req, res, next) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            return next(new APIError('errors.missingFields', 400));
        }

        const user = await findDashboardResetUser(email);
        if (
            !user ||
            !user.passwordResetOtp ||
            user.passwordResetOtp !== hashToken(String(otp).trim()) ||
            !user.passwordResetOtpExpires ||
            user.passwordResetOtpExpires < Date.now()
        ) {
            return next(new APIError('errors.invalidOrExpiredOtp', 400));
        }

        const { raw, hashed } = randomToken();
        user.passwordResetToken = hashed;
        user.passwordResetExpires = expiresIn('PASSWORD_RESET_EXPIRE', '10m');
        user.passwordResetOtp = undefined;
        user.passwordResetOtpExpires = undefined;
        await user.save({ validateBeforeSave: false });

        res.status(200).json({
            status: 'success',
            message: req.t ? req.t('messages.otpVerified') : 'OTP verified',
            resetToken: raw,
        });
    } catch (err) {
        next(err);
    }
};

exports.resetPassword = async (req, res, next) => {
    try {
        const password = req.body.password || req.body.newPassword;
        const confirmPassword = req.body.confirmPassword;

        if (!password) {
            return next(new APIError('errors.missingFields', 400));
        }
        if (String(password).length < 8) {
            return next(new APIError('errors.passwordTooShort', 400));
        }
        if (confirmPassword !== undefined && confirmPassword !== password) {
            return next(new APIError('errors.passwordsDoNotMatch', 400));
        }
        if (!req.params.token) {
            return next(new APIError('errors.invalidOrExpiredToken', 400));
        }

        const user = await User.findOne({
            passwordResetToken: hashToken(req.params.token),
            passwordResetExpires: { $gt: Date.now() },
        }).select('+password +active +passwordResetToken +passwordResetExpires');

        if (!user || !dashboardRoles.has(user.role) || user.active === false) {
            return next(new APIError('errors.invalidOrExpiredToken', 400));
        }

        user.password = password;
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        user.passwordResetOtp = undefined;
        user.passwordResetOtpExpires = undefined;
        user.isEmailVerified = true;
        await user.save();

        const session = await issueDashboardSession(user);
        res.status(200).json({
            status: 'success',
            message: req.t ? req.t('messages.passwordResetSuccess') : 'Password reset successfully',
            token: session.token,
            data: { user: session.user },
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
