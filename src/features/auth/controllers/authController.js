const crypto = require('crypto');
const ms = require('ms');
const mongoose = require('mongoose');
const { pick } = require('lodash');
const User = require('../models/userModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Booking = require('../../bookings/models/bookingModel');
const City = require('../../cities/models/cityModel');
const Country = require('../../countries/models/countryModel');
const Region = require('../../regions/models/regionModel');
const { ensureDefaultCountry } = require('../../countries/countryService');
const OwnerRegistrationRequest = require('../../owner-requests/models/ownerRegistrationRequestModel');
const Notification = require('../../notifications/models/notificationModel');
const Review = require('../../reviews/models/reviewModel');
const Conversation = require('../../chat/models/conversationModel');
const Message = require('../../chat/models/messageModel');
const chatRealtime = require('../../chat/chatRealtime');
const { refreshListingRating } = require('../../reviews/reviewService');
const { purgeAdvertisements } = require('../../advertisements/purgeAdvertisement');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { generateToken } = require('../../../utils/generateToken');
const { sendVerificationEmail, sendPasswordResetOtpEmail } = require('../../../utils/sendEmail');
const { deleteImageFile } = require('../../../utils/imageUrl');
const { linkFcmToken, parseFcmToken, removeFcmToken: removeStoredFcmToken } = require('../../notifications/fcmToken');
const { normalizeLocale } = require('../../../../utils/i18n');
const { issueFirebaseToken } = require('../../chat/chatFirebaseAuth');

const withFirebaseToken = async (user) => {
    try {
        return await issueFirebaseToken(user);
    } catch (err) {
        console.error('FIREBASE TOKEN:', err.message);
        return null;
    }
};

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

const randomToken = () => {
    const raw = crypto.randomBytes(32).toString('base64url');
    return { raw, hashed: hashToken(raw) };
};

const expiresIn = (envKey, fallback) =>
    new Date(Date.now() + (ms(process.env[envKey] || fallback) || ms(fallback)));

const clean = (user) => {
    const obj = user.toObject();
    ['password', 'emailVerificationToken', 'emailVerificationExpires',
        'passwordResetToken', 'passwordResetExpires', 'active', 'fcmTokens', 'fcmToken', '__v'].forEach(k => delete obj[k]);
    return obj;
};

const authToken = (user) => generateToken({
    id: user._id,
    role: user.role || 'user',
});

const deleteUserData = async (userId) => {
    if (!userId) return;

    const user = await User.findById(userId).setOptions({ includeInactive: true }).select('+active');
    if (!user) return;

    if (user.avatar) deleteImageFile(user.avatar);

    const ads = await Advertisement.find({ owner: userId }).select('_id');
    await purgeAdvertisements(ads.map((ad) => ad._id));

    await Booking.deleteMany({ user: userId });
    const userReviews = await Review.find({ user: userId }).select('advertisement');
    await Review.deleteMany({ user: userId });
    const ratedAds = [...new Set(userReviews.map((item) => String(item.advertisement)))];
    await Promise.all(ratedAds.map((id) => refreshListingRating(id)));
    const userConversations = await Conversation.find({
        $or: [{ guest: userId }, { owner: userId }],
    }).select('_id guest owner');
    if (userConversations.length) {
        const conversationIds = userConversations.map((item) => item._id);
        await Promise.all(userConversations.map((conversation) => chatRealtime.deleteConversationData(conversation)));
        await Message.deleteMany({ conversation: { $in: conversationIds } });
        await Conversation.deleteMany({ _id: { $in: conversationIds } });
    }
    await OwnerRegistrationRequest.deleteMany({
        $or: [{ ownerUser: userId }, { ownerEmail: user.email }],
    });
    await Notification.updateMany({ userIds: userId }, { $pull: { userIds: userId } });
    await Notification.updateMany({ sentBy: userId }, { $set: { sentBy: null } });
    const orphaned = await Notification.find({
        targetType: { $in: ['user', 'users'] },
        userIds: { $size: 0 },
    }).select('image');
    orphaned.forEach((item) => deleteImageFile(item.image));
    if (orphaned.length) {
        await Notification.deleteMany({ _id: { $in: orphaned.map((item) => item._id) } });
    }

    await User.deleteOne({ _id: userId });
};

exports.deleteUserData = deleteUserData;

exports.signUp = async (req, res, next) => {
    const { name, email, phone, password, confirmPassword, acceptTerms } = req.body;
    if (!email || !password || !confirmPassword) return next(new APIError('errors.missingFields', 400));
    if (password !== confirmPassword) return next(new APIError('errors.passwordsDoNotMatch', 400));
    if (!acceptTerms) return next(new APIError('errors.mustAcceptTerms', 400));

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail }).select('+active');
    if (existingUser) {
        if (existingUser.active === false) {
            await deleteUserData(existingUser._id);
        } else {
            return next(new APIError('errors.emailAlreadyExists', 400));
        }
    }

    const { raw, hashed } = randomToken();

    const user = await User.create({
        name: name || null,
        email: normalizedEmail,
        phone: phone || null,
        password,
        provider: 'local',
        language: req.locale === 'en' ? 'en' : 'ar',
        emailVerificationToken: hashed,
        emailVerificationExpires: expiresIn('EMAIL_VERIFICATION_EXPIRE', '24h'),
    });

    sendVerificationEmail(user.email, user.name, raw, req.locale).catch(console.error);

    SuccessResponse.created(res, {
        message: req.t('messages.signUpSuccess'),
        data: { user: clean(user) },
    });
};

exports.login = async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) return next(new APIError('errors.missingFields', 400));

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select('+password +active').populate('region', 'name nameAr');
    if (!user) return next(new APIError('errors.invalidCredentials', 401));
    if (user.active === false) return next(new APIError('errors.userDisabled', 403));
    if (user.provider === 'apple') return next(new APIError('errors.useAppleLogin', 400));
    if (user.provider !== 'local') return next(new APIError('errors.useGoogleLogin', 400));
    if (!(await user.comparePassword(password))) return next(new APIError('errors.invalidCredentials', 401));
    if (!user.isEmailVerified) return next(new APIError('errors.emailNotVerified', 403));

    let fcmTokenLinked = false;
    try {
        fcmTokenLinked = await linkFcmToken(user._id, req.body);
    } catch (err) {
        return next(err);
    }

    const firebaseToken = await withFirebaseToken(user);
    SuccessResponse.ok(res, {
        message: req.t('messages.loginSuccess'),
        token: authToken(user),
        data: { user: clean(user), fcmTokenLinked, firebaseToken },
    });
};

exports.selectCountry = async (req, res, next) => {
    const countryId = req.body.countryId || req.body.country;
    if (!countryId) return next(new APIError('validation.countryRequired', 400));
    if (!mongoose.Types.ObjectId.isValid(countryId)) return next(new APIError('errors.invalidCountryId', 400));

    await ensureDefaultCountry();
    const country = await Country.findById(countryId);
    if (!country) return next(new APIError('errors.countryNotFound', 404));

    const updateObj = { country: country._id };
    if (req.user.city) {
        const currentCity = await City.findById(req.user.city._id || req.user.city).select('country');
        if (!currentCity || String(currentCity.country || '') !== String(country._id)) {
            updateObj.city = null;
            updateObj.region = null;
        }
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        updateObj,
        { new: true }
    ).populate('country', 'name nameAr code image').populate('city', 'name nameAr image').populate('region', 'name nameAr');

    if (!user) return next(new APIError('errors.userNotFound', 404));

    SuccessResponse.ok(res, {
        message: req.t('messages.countrySelected'),
        data: { user: clean(user) },
    });
};

exports.selectCity = async (req, res, next) => {
    const cityId = req.body.cityId || req.body.city;
    if (!cityId) return next(new APIError('validation.cityRequired', 400));
    if (!mongoose.Types.ObjectId.isValid(cityId)) return next(new APIError('errors.invalidCityId', 400));

    await ensureDefaultCountry();
    const city = await City.findById(cityId);
    if (!city) return next(new APIError('errors.cityNotFound', 404));

    const updateObj = { city: city._id };
    if (city.country) updateObj.country = city.country;
    if (req.user.region) {
        const currentRegion = await Region.findById(req.user.region._id || req.user.region).select('city');
        if (!currentRegion || String(currentRegion.city || '') !== String(city._id)) {
            updateObj.region = null;
        }
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        updateObj,
        { new: true }
    ).populate('country', 'name nameAr code image').populate('city', 'name nameAr image').populate('region', 'name nameAr');

    if (!user) return next(new APIError('errors.userNotFound', 404));

    SuccessResponse.ok(res, {
        message: req.t('messages.citySelected'),
        data: { user: clean(user) },
    });
};

exports.selectRegion = async (req, res, next) => {
    const regionId = req.body.regionId || req.body.region;
    if (!regionId) return next(new APIError('validation.regionRequired', 400));
    if (!mongoose.Types.ObjectId.isValid(regionId)) return next(new APIError('errors.invalidRegionId', 400));

    const region = await Region.findById(regionId);
    let updateObj = {};

    if (region) {
        updateObj.region = region._id;
        if (region.city) {
            updateObj.city = region.city;
            const city = await City.findById(region.city).select('country');
            if (city?.country) updateObj.country = city.country;
        }
    } else {
        const city = await City.findById(regionId);
        if (city) {
            updateObj.city = city._id;
            if (city.country) updateObj.country = city.country;
        } else {
            return next(new APIError('errors.regionNotFound', 404));
        }
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        updateObj,
        { new: true }
    ).populate('country', 'name nameAr code image').populate('city', 'name nameAr image').populate('region', 'name nameAr');

    if (!user) return next(new APIError('errors.userNotFound', 404));

    SuccessResponse.ok(res, {
        message: req.t('messages.regionSelected'),
        data: { user: clean(user) },
    });
};

exports.logout = async (req, res) => {
    const parsed = parseFcmToken(req.body);
    if (parsed.token) await removeStoredFcmToken(req.user._id, parsed.token);
    SuccessResponse.ok(res, { message: req.t('messages.logoutSuccess') });
};

exports.registerFcmToken = async (req, res, next) => {
    try {
        const linked = await linkFcmToken(req.user._id, req.body);
        if (!linked) return next(new APIError('errors.invalidFcmToken', 400));
        SuccessResponse.ok(res, { message: req.t('messages.fcmTokenSaved'), data: { fcmTokenLinked: true } });
    } catch (err) {
        next(err);
    }
};

exports.removeFcmToken = async (req, res, next) => {
    const parsed = parseFcmToken({ ...req.query, ...req.body });
    if (!parsed.token) return next(new APIError('errors.invalidFcmToken', 400));
    await removeStoredFcmToken(req.user._id, parsed.token);
    SuccessResponse.ok(res, { message: req.t('messages.fcmTokenRemoved'), data: { fcmTokenLinked: false } });
};

exports.verifyEmail = async (req, res, next) => {
    const user = await User.findOne({
        emailVerificationToken: hashToken(req.params.token),
        emailVerificationExpires: { $gt: Date.now() },
    }).select('+emailVerificationToken +emailVerificationExpires');

    if (!user) return next(new APIError('errors.invalidOrExpiredToken', 400));

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save({ validateBeforeSave: false });

    SuccessResponse.ok(res, { message: req.t('messages.emailVerified') });
};

exports.resendVerificationEmail = async (req, res, next) => {
    const { email } = req.body;
    if (!email) return next(new APIError('errors.missingFields', 400));

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select('+emailVerificationToken +emailVerificationExpires');

    if (!user) return SuccessResponse.ok(res, { message: req.t('messages.verificationEmailSent') });
    if (user.isEmailVerified) return next(new APIError('errors.emailAlreadyVerified', 400));

    const { raw, hashed } = randomToken();
    user.emailVerificationToken = hashed;
    user.emailVerificationExpires = expiresIn('EMAIL_VERIFICATION_EXPIRE', '24h');
    await user.save({ validateBeforeSave: false });

    await sendVerificationEmail(user.email, user.name, raw, req.locale);

    SuccessResponse.ok(res, { message: req.t('messages.verificationEmailSent') });
};

exports.forgotPassword = async (req, res, next) => {
    const { email } = req.body;
    if (!email) return next(new APIError('errors.missingFields', 400));

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    const sendResetNotice = () => SuccessResponse.ok(res, {
        message: req.t('messages.passwordResetEmailSent'),
    });

    if (!user || user.provider !== 'local') return sendResetNotice();

    const otp = String(crypto.randomInt(100000, 1000000));

    user.passwordResetOtp = hashToken(otp);
    user.passwordResetOtpExpires = expiresIn('PASSWORD_RESET_EXPIRE', '10m');
    await user.save({ validateBeforeSave: false });

    try {
        await sendPasswordResetOtpEmail(user.email, user.name, otp, req.locale);
    } catch (emailErr) {
        console.error('[forgotPassword] SMTP error:', emailErr);
        user.passwordResetOtp = undefined;
        user.passwordResetOtpExpires = undefined;
        await user.save({ validateBeforeSave: false });
        return next(new APIError('errors.emailSendFailed', 500));
    }

    sendResetNotice();
};

exports.verifyResetOtp = async (req, res, next) => {
    const { email, otp } = req.body;
    if (!email || !otp) return next(new APIError('errors.missingFields', 400));

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail })
        .select('+passwordResetOtp +passwordResetOtpExpires');

    if (
        !user ||
        !user.passwordResetOtp ||
        user.passwordResetOtp !== hashToken(String(otp)) ||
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

    SuccessResponse.ok(res, {
        message: req.t('messages.otpVerified'),
        resetToken: raw,
    });
};

exports.resetPassword = async (req, res, next) => {
    const { password } = req.body;
    if (!password) return next(new APIError('errors.missingFields', 400));

    const user = await User.findOne({
        passwordResetToken: hashToken(req.params.token),
        passwordResetExpires: { $gt: Date.now() },
    }).select('+passwordResetToken +passwordResetExpires');

    if (!user) return next(new APIError('errors.invalidOrExpiredToken', 400));

    user.password = password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.isEmailVerified = true;
    await user.save();

    SuccessResponse.ok(res, {
        message: req.t('messages.passwordResetSuccess'),
        token: authToken(user),
    });
};

exports.changePassword = async (req, res, next) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return next(new APIError('errors.missingFields', 400));
    if (currentPassword === newPassword) return next(new APIError('errors.samePassword', 400));

    const user = await User.findById(req.user._id).select('+password');
    if (!user) return next(new APIError('errors.userNotFound', 404));
    if (!(await user.comparePassword(currentPassword))) return next(new APIError('errors.wrongCurrentPassword', 401));

    user.password = newPassword;
    await user.save();

    SuccessResponse.ok(res, {
        message: req.t('messages.passwordChanged'),
        token: authToken(user),
    });
};

const presentUser = (user) => {
    const obj = user?.toObject ? clean(user) : { ...(user || {}) };
    if (obj.firebaseUid) obj.uid = obj.firebaseUid;
    if (obj.avatar && !obj.picture) obj.picture = obj.avatar;
    return obj;
};

exports.getMe = (req, res) => {
    SuccessResponse.ok(res, { data: { user: presentUser(req.user) } });
};

exports.firebaseToken = async (req, res, next) => {
    try {
        const firebaseToken = await issueFirebaseToken(req.user);
        if (!firebaseToken) return next(new APIError('errors.somethingWentWrong', 500));
        SuccessResponse.ok(res, {
            data: {
                firebaseToken,
                mongoId: String(req.user._id),
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.updateProfile = async (req, res, next) => {
    const updates = pick(req.body, ['name', 'avatar', 'language']);
    if (updates.language && updates.language !== 'ar' && updates.language !== 'en') {
        delete updates.language;
    }

    if (!Object.keys(updates).length) return next(new APIError('errors.noUpdatableFields', 400));

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    if (!user) return next(new APIError('errors.userNotFound', 404));

    SuccessResponse.ok(res, {
        message: req.t('messages.profileUpdated'),
        data: { user: clean(user) },
    });
};

exports.deleteAccount = async (req, res, next) => {
    const userId = req.user._id;
    const user = await User.findById(userId).setOptions({ includeInactive: true });
    if (!user) return next(new APIError('errors.userNotFound', 404));

    await deleteUserData(userId);

    SuccessResponse.ok(res, {
        message: req.t('messages.accountDeleted'),
    });
};

const SOCIAL_SIGN_IN = {
    google: 'google.com',
    apple: 'apple.com',
};

const readPersonName = (value) => {
    if (!value) return '';
    if (typeof value === 'object') {
        const first = value.givenName || value.firstName || value.first || '';
        const last = value.familyName || value.lastName || value.last || '';
        return `${first} ${last}`.replace(/\s+/g, ' ').trim();
    }
    return String(value).replace(/\s+/g, ' ').trim();
};

const explicitSocialName = (decoded) => {
    const raw = readPersonName(decoded?.name || decoded?.displayName);
    return raw.length >= 2 ? raw.slice(0, 50) : '';
};

const normalizeSocialName = (decoded) => {
    const explicit = explicitSocialName(decoded);
    if (explicit) return explicit;
    const local = String(decoded.email || '').split('@')[0].trim();
    if (local.length >= 2) return local.slice(0, 50);
    return 'User';
};

const socialEmail = (decoded) => String(
    decoded?.email || decoded?.firebase?.identities?.email?.[0] || ''
).toLowerCase().trim();

const isReplaceablePhoto = (url) => !url || /googleusercontent\.com/.test(String(url));

const resolveCityId = async (cityId) => {
    if (!cityId || !mongoose.Types.ObjectId.isValid(cityId)) return null;
    const city = await City.findById(cityId).select('_id');
    return city ? city._id : null;
};

const upsertSocialUser = async (decoded, cityId, provider = 'google') => {
    const email = socialEmail(decoded);
    if (!decoded?.uid || !email) {
        if (provider === 'apple' && decoded?.uid) throw new APIError('errors.appleEmailRequired', 400);
        throw new APIError('errors.missingFields', 400);
    }

    const name = normalizeSocialName({ ...decoded, email });
    const picture = decoded.picture || decoded.photoURL || null;
    const city = await resolveCityId(cityId);

    let user = await User.findOne({ firebaseUid: decoded.uid })
        .setOptions({ includeInactive: true })
        .select('+active');

    if (!user) {
        user = await User.findOne({ email })
            .setOptions({ includeInactive: true })
            .select('+active');
    }

    if (user) {
        if (user.active === false) throw new APIError('errors.userDisabled', 403);

        user.firebaseUid = decoded.uid;
        user.email = email;
        user.isEmailVerified = true;
        const socialName = explicitSocialName(decoded);
        if (socialName) user.name = socialName;
        else if (!user.name) user.name = name;
        if (picture && isReplaceablePhoto(user.avatar)) user.avatar = picture;
        if (user.provider !== 'local') user.provider = provider;
        if (city) user.city = city;

        try {
            await user.save({ validateBeforeSave: false });
        } catch (err) {
            if (err.code === 11000) throw new APIError('errors.emailAlreadyExists', 400);
            throw err;
        }
        return user;
    }

    try {
        return await User.create({
            name,
            email,
            firebaseUid: decoded.uid,
            avatar: picture,
            provider,
            isEmailVerified: true,
            language: 'ar',
            ...(city ? { city } : {}),
        });
    } catch (err) {
        if (err.code === 11000) throw new APIError('errors.emailAlreadyExists', 400);
        throw err;
    }
};

const upsertGoogleUser = (decoded, cityId) => upsertSocialUser(decoded, cityId, 'google');

exports.upsertGoogleUser = upsertGoogleUser;
exports.upsertSocialUser = upsertSocialUser;

const firebaseAuthError = (err, provider) => {
    const invalidKey = provider === 'apple' ? 'errors.invalidAppleToken' : 'errors.invalidFirebaseToken';
    const map = {
        'auth/id-token-expired': new APIError(provider === 'apple' ? 'errors.appleTokenExpired' : 'errors.firebaseTokenExpired', 401),
        'auth/id-token-revoked': new APIError(provider === 'apple' ? 'errors.appleTokenRevoked' : 'errors.firebaseTokenRevoked', 401),
        'auth/user-disabled': new APIError('errors.userDisabled', 403),
        'auth/argument-error': new APIError(invalidKey, 401),
        'auth/invalid-id-token': new APIError(invalidKey, 401),
    };
    return map[err.code] || (err.code?.startsWith('auth/') ? new APIError(invalidKey, 401) : err);
};

const socialLogin = (provider) => async (req, res, next) => {
    try {
        const firebaseToken = req.body.firebaseIdToken || req.body.idToken || req.headers.authorization?.split(' ')[1];
        if (!firebaseToken) return next(new APIError('errors.tokenRequired', 401));

        const admin = require('../../../../admin/config/firebase');
        const decoded = await admin.auth().verifyIdToken(firebaseToken);
        if (decoded.firebase?.sign_in_provider !== SOCIAL_SIGN_IN[provider]) {
            return next(new APIError('errors.wrongSignInProvider', 401));
        }

        const saved = await upsertSocialUser(
            decoded,
            req.query.city || req.body.city || req.body.cityId,
            provider
        );
        const fcmTokenLinked = await linkFcmToken(saved._id, req.body);
        const user = await User.findById(saved._id).populate('country', 'name nameAr code image').populate('city', 'name nameAr image').populate('region', 'name nameAr');
        const chosen = normalizeLocale(req.headers.lang || req.headers['x-lang']);
        if ((chosen === 'ar' || chosen === 'en') && user && user.language !== chosen) {
            user.language = chosen;
            await User.updateOne({ _id: user._id }, { language: chosen });
        }
        const presented = presentUser(user);

        const chatFirebaseToken = await withFirebaseToken(user);
        SuccessResponse.ok(res, {
            message: req.t('messages.loginSuccess'),
            token: authToken(user),
            data: {
                uid: decoded.uid,
                email: presented.email,
                name: presented.name,
                picture: presented.picture || decoded.picture || null,
                user: presented,
                fcmTokenLinked,
                firebaseToken: chatFirebaseToken,
            },
        });
    } catch (err) {
        next(err instanceof APIError ? err : firebaseAuthError(err, provider));
    }
};

exports.googleLogin = socialLogin('google');
exports.appleLogin = socialLogin('apple');
