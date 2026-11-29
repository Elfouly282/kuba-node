const express = require('express');
const router = express.Router();

const {
    getAll,
    getOne,
    approve,
    reject,
} = require('../../../../src/features/owner-requests/controllers/ownerRequestController');

const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');
const { validateOwnerRequestId } = require('../../../../src/features/owner-requests/middleware/ownerRequestMiddleware');

router.use(protectAdmin, requireAdmin);

router.get('/', getAll);
router.get('/:id', validateOwnerRequestId, getOne);
router.patch('/:id/approve', validateOwnerRequestId, approve);
router.patch('/:id/reject', validateOwnerRequestId, reject);

module.exports = router;