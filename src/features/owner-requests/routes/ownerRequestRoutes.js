const express = require('express');
const router = express.Router();

const {
    sendContactOtp,
    verifyContactOtp,
    submit,
} = require('../controllers/ownerRequestController');

const { uploadFields } = require('../../../middleware/uploadMiddleware');
const {
    requireVerifiedContactEmail,
    validateOwnerListingApplication,
    ensureNoPendingOwnerRequest,
} = require('../middleware/ownerRequestMiddleware');

const listingUploads = uploadFields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 20 },
], 'advertisements');

router.post('/contact-otp', sendContactOtp);
router.post('/verify-contact-otp', verifyContactOtp);

router.post(
    '/',
    ...listingUploads,
    requireVerifiedContactEmail,
    validateOwnerListingApplication,
    ensureNoPendingOwnerRequest,
    submit,
);

module.exports = router;