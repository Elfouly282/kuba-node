const express = require('express');
const router = express.Router();

const {
    getAll,
    getOne,
    getMine,
    submitAdditional,
    approve,
    reject,
} = require('../../../../src/features/owner-requests/controllers/ownerRequestController');

const { protectAdmin, requireAdmin, restrictTo } = require('../../../middleware/authMiddleware');
const { uploadFields } = require('../../../middleware/uploadMiddleware');
const {
    validateOwnerRequestId,
    validateAdditionalListingApplication,
} = require('../../../../src/features/owner-requests/middleware/ownerRequestMiddleware');

const listingUploads = uploadFields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 20 },
], 'advertisements');

router.use(protectAdmin);

router.get('/mine', restrictTo('owner', 'advertiser'), getMine);
router.post(
    '/mine',
    restrictTo('owner', 'advertiser'),
    ...listingUploads,
    validateAdditionalListingApplication,
    submitAdditional,
);

router.use(requireAdmin);

router.get('/', getAll);
router.get('/:id', validateOwnerRequestId, getOne);
router.patch('/:id/approve', validateOwnerRequestId, approve);
router.patch('/:id/reject', validateOwnerRequestId, reject);

module.exports = router;