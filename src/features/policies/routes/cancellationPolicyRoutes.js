const express = require('express');
const router = express.Router();
const { getCancellationPolicy } = require('../controllers/policyController');

router.get('/', getCancellationPolicy);

module.exports = router;
