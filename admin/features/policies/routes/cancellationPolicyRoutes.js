const express = require('express');
const router = express.Router();
const {
    getCancellationPolicy,
    updateCancellationPolicy,
} = require('../../../../src/features/policies/controllers/policyController');
const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');

router.get('/', protectAdmin, requireAdmin, getCancellationPolicy);
router.put('/', protectAdmin, requireAdmin, updateCancellationPolicy);

module.exports = router;
