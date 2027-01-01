const express = require('express');
const router = express.Router();
const { bookingWebhook, inventoryWebhook } = require('../controllers/webhookController');

router.post('/booking', bookingWebhook);
router.post('/inventory', inventoryWebhook);

module.exports = router;
