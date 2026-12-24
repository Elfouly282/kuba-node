const express = require('express');
const router = express.Router();
const { protect } = require('../../auth/middleware/authMiddleware');
const {
    open,
    list,
    getOne,
    listMessages,
    sendMessage,
    markRead,
} = require('../controllers/chatController');

router.use(protect);
router.get('/', list);
router.post('/', open);
router.get('/:id', getOne);
router.get('/:id/messages', listMessages);
router.post('/:id/messages', sendMessage);
router.patch('/:id/read', markRead);

module.exports = router;
