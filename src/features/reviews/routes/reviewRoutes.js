const express = require('express');
const router = express.Router();
const { protect } = require('../../auth/middleware/authMiddleware');
const {
    create,
    skip,
    listMine,
    eligible,
} = require('../controllers/reviewController');

router.get('/me', protect, listMine);
router.get('/eligible', protect, eligible);
router.post('/skip', protect, skip);
router.post('/', protect, create);

module.exports = router;
