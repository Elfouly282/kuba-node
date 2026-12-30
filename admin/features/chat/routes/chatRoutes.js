const express = require('express');
const router = express.Router();
const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');
const { uploadSingle } = require('../../../../src/middleware/uploadMiddleware');
const {
    open,
    list,
    getOne,
    listMessages,
    sendMessage,
    editMessage,
    deleteMessage,
    reactToMessage,
    removeReaction,
    deleteConversation,
    markRead,
    liveInbox,
    liveMessages,
    listAlerts,
    setConversationLock,
    markAdminList,
} = require('../../../../src/features/chat/controllers/chatController');

router.use(protectAdmin);
router.get('/', markAdminList, list);
router.post('/', open);
router.get('/alerts', markAdminList, listAlerts);
router.get('/live', markAdminList, liveInbox);
router.get('/:id/live', liveMessages);
router.get('/:id', getOne);
router.patch('/:id/lock', requireAdmin, markAdminList, setConversationLock);
router.delete('/:id', markAdminList, deleteConversation);
router.get('/:id/messages', listMessages);
router.post('/:id/messages', ...uploadSingle('image', 'chat'), sendMessage);
router.patch('/:id/messages/:messageId', editMessage);
router.delete('/:id/messages/:messageId', deleteMessage);
router.put('/:id/messages/:messageId/reaction', reactToMessage);
router.delete('/:id/messages/:messageId/reaction', removeReaction);
router.patch('/:id/read', markRead);

module.exports = router;
