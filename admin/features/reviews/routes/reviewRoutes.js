const express = require('express');
const router = express.Router();
const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');
const { listAdmin, removeAdmin, approve, reject } = require('../../../../src/features/reviews/controllers/reviewController');

router.use(protectAdmin);
router.get('/', listAdmin);
router.patch('/:id/approve', approve);
router.patch('/:id/reject', reject);
router.delete('/:id', requireAdmin, removeAdmin);

module.exports = router;
