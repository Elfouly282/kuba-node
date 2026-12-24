const express = require('express');
const router = express.Router();
const { protectAdmin } = require('../../../middleware/authMiddleware');
const {
    open,
    list,
    getOne,
    listMessages,
    sendMessage,
    markRead,
    markAdminList,
} = require('../../../../src/features/chat/controllers/chatController');

router.use(protectAdmin);
router.get('/', markAdminList, list);
router.post('/', open);
router.get('/:id', getOne);
router.get('/:id/messages', listMessages);
router.post('/:id/messages', sendMessage);
router.patch('/:id/read', markRead);

module.exports = router;
