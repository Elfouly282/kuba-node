const express = require('express');
const router = express.Router();
const { login, getMe, updateMe, changePassword, googleLogin, appleLogin } = require('../controllers/authController');
const { protectAdmin } = require('../../../middleware/authMiddleware');

router.post('/login', login);
router.post('/google', googleLogin);
router.post('/apple', appleLogin);
router.get('/me', protectAdmin, getMe);
router.patch('/me', protectAdmin, updateMe);
router.patch('/change-password', protectAdmin, changePassword);

module.exports = router;
