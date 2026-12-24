const express = require('express');
const { search, searchMap } = require('../../advertisements/controllers/advertisementController');

const router = express.Router();

router.get('/map', searchMap);
router.post('/map', searchMap);
router.get('/', search);
router.post('/', search);

module.exports = router;
