const express = require('express');
const router = express.Router();

const {
    submit,
    getMyRequest,
} = require('../controllers/ownerRequestController');

const { uploadFields } = require('../../../middleware/uploadMiddleware');
const { protect } = require('../../auth/middleware/authMiddleware');
const { validateCreateAdvertisement } = require('../../advertisements/middleware/advertisementMiddleware');
const { ensureNoPendingOwnerRequest } = require('../middleware/ownerRequestMiddleware');

const advertisementUploads = uploadFields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 4 },
], 'advertisements');

router.post(
    '/',
    protect,
    ...advertisementUploads,
    ensureNoPendingOwnerRequest,
    validateCreateAdvertisement,
    submit,
);

router.get('/me', protect, getMyRequest);

module.exports = router;