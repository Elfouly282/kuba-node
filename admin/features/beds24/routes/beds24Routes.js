const express = require('express');
const router = express.Router();
const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');
const controller = require('../../../../src/features/beds24/controllers/adminBeds24Controller');

router.use(protectAdmin, requireAdmin);

router.get('/status', controller.status);
router.post('/setup', controller.setup);
router.get('/properties', controller.properties);
router.get('/logs', controller.logs);
router.get('/mappings', controller.list);
router.post('/mappings', controller.create);
router.patch('/mappings/:id', controller.update);
router.delete('/mappings/:id', controller.remove);

module.exports = router;
