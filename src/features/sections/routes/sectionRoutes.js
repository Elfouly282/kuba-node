const express = require('express');
const router = express.Router();

const { getAll, getOne } = require('../controllers/sectionController');
const { validateSectionId } = require('../middleware/sectionMiddleware');

router.get('/', getAll);
router.get('/:id', validateSectionId, getOne);

module.exports = router;
