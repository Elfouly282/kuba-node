const express = require('express');
const router = express.Router();
const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');
const { listAdmin, removeAdmin } = require('../../../../src/features/reviews/controllers/reviewController');

router.use(protectAdmin);
router.get('/', listAdmin);
router.delete('/:id', requireAdmin, removeAdmin);

module.exports = router;
