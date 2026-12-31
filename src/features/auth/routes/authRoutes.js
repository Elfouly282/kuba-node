const express = require('express');
const router = express.Router();

const {
    signUp,
    login,
    logout,
    verifyEmail,
    resendVerificationEmail,
    forgotPassword,
    verifyResetOtp,
    resetPassword,
    changePassword,
    getMe,
    firebaseToken,
    updateProfile,
    deleteAccount,
    googleLogin,
    appleLogin,
    selectCountry,
    selectCity,
    selectRegion,
    registerFcmToken,
    removeFcmToken,
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');
const {
    validateSignUp,
    validateLogin,
    validateSelectRegion,
    validateChangePassword,
    validateForgotPassword,
    validateVerifyResetOtp,
    validateResetPassword,
    validateResendVerification,
} = require('../middleware/authValidationMiddleware');

router.post('/signup', validateSignUp, signUp);
router.post('/login', validateLogin, login);
router.post('/google', googleLogin);
router.post('/apple', appleLogin);
router.get('/verify-email/:token', verifyEmail);
router.post('/resend-verification', validateResendVerification, resendVerificationEmail);
router.post('/forgot-password', validateForgotPassword, forgotPassword);
router.post('/verify-reset-otp', validateVerifyResetOtp, verifyResetOtp);
router.patch('/reset-password/:token', validateResetPassword, resetPassword);

router.post('/logout', protect, logout);
router.put('/fcm-token', protect, registerFcmToken);
router.delete('/fcm-token', protect, removeFcmToken);
router.patch('/change-password', protect, validateChangePassword, changePassword);
router.get('/me', protect, getMe);
router.get('/firebase-token', protect, firebaseToken);
router.patch('/update-profile', protect, updateProfile);
router.post('/select-country', protect, selectCountry);
router.patch('/select-country', protect, selectCountry);
router.post('/select-city', protect, selectCity);
router.patch('/select-city', protect, selectCity);
router.post('/select-region', protect, validateSelectRegion, selectRegion);
router.patch('/select-region', protect, validateSelectRegion, selectRegion);
router.delete('/delete-account', protect, deleteAccount);

module.exports = router;
