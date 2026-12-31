const express = require('express');
const router = express.Router();

const {
    getAll,
    getOne,
    getCountryCities,
    create,
    update,
    remove,
} = require('../controllers/countryController');

const { uploadSingle } = require('../../../middleware/uploadMiddleware');
const { protectAdmin, requireAdmin } = require('../../../middleware/authMiddleware');

router.get('/', getAll);
router.get('/:id/cities', getCountryCities);
router.get('/:id', getOne);

router.post('/', protectAdmin, requireAdmin, ...uploadSingle('image', 'countries'), create);
router.patch('/:id', protectAdmin, requireAdmin, ...uploadSingle('image', 'countries'), update);
router.put('/:id', protectAdmin, requireAdmin, ...uploadSingle('image', 'countries'), update);
router.delete('/:id', protectAdmin, requireAdmin, remove);

module.exports = router;
