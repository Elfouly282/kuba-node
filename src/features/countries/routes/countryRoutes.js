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

const {
    validateCountryId,
    validateCreateCountry,
    validateUpdateCountry,
} = require('../middleware/countryMiddleware');

const { uploadSingle } = require('../../../middleware/uploadMiddleware');
const { protect, restrictTo } = require('../../auth/middleware/authMiddleware');

router.get('/', getAll);
router.get('/:id/cities', validateCountryId, getCountryCities);
router.get('/:id', validateCountryId, getOne);

router.post('/', protect, restrictTo('admin'), ...uploadSingle('image', 'countries'), validateCreateCountry, create);
router.patch('/:id', protect, restrictTo('admin'), validateCountryId, ...uploadSingle('image', 'countries'), validateUpdateCountry, update);
router.put('/:id', protect, restrictTo('admin'), validateCountryId, ...uploadSingle('image', 'countries'), validateUpdateCountry, update);
router.delete('/:id', protect, restrictTo('admin'), validateCountryId, remove);

module.exports = router;
