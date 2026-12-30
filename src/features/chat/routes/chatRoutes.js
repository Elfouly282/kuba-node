const express = require('express');
const router = express.Router();
const { protect } = require('../../auth/middleware/authMiddleware');
const { uploadSingle } = require('../../../middleware/uploadMiddleware');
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
} = require('../controllers/chatController');

router.use(protect);
router.get('/', list);
router.post('/', open);
router.get('/alerts', listAlerts);
router.get('/live', liveInbox);
router.get('/:id/live', liveMessages);
router.get('/:id', getOne);
router.delete('/:id', deleteConversation);
router.get('/:id/messages', listMessages);
router.post('/:id/messages', ...uploadSingle('image', 'chat'), sendMessage);
router.patch('/:id/messages/:messageId', editMessage);
router.delete('/:id/messages/:messageId', deleteMessage);
router.put('/:id/messages/:messageId/reaction', reactToMessage);
router.delete('/:id/messages/:messageId/reaction', removeReaction);
router.patch('/:id/read', markRead);

module.exports = router;
