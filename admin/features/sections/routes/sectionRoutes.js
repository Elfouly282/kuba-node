const express = require('express');
const router = express.Router();

const {
    getAll,
    getOne,
    create,
    update,
    remove,
} = require('../controllers/sectionController');

const { uploadSingle } = require('../../../middleware/uploadMiddleware');
const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', protectAdmin, requireAdmin, ...uploadSingle('image', 'sections'), create);
router.patch('/:id', protectAdmin, requireAdmin, ...uploadSingle('image', 'sections'), update);
router.put('/:id', protectAdmin, requireAdmin, ...uploadSingle('image', 'sections'), update);
router.delete('/:id', protectAdmin, requireAdmin, remove);

module.exports = router;
