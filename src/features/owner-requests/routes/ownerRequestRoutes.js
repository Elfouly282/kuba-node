const express = require('express');
const router = express.Router();

const { submit } = require('../controllers/ownerRequestController');

const { uploadFields } = require('../../../middleware/uploadMiddleware');
const {
    validateOwnerListingApplication,
    ensureNoPendingOwnerRequest,
} = require('../middleware/ownerRequestMiddleware');

const listingUploads = uploadFields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 4 },
], 'advertisements');

router.post(
    '/',
    ...listingUploads,
    validateOwnerListingApplication,
    ensureNoPendingOwnerRequest,
    submit,
);

module.exports = router;