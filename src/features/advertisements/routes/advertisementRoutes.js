const express = require('express');
const router = express.Router();

const {
    getAll,
    search,
    searchMap,
    getSuggestions,
    getOne,
    create,
    update,
    remove,
} = require('../controllers/advertisementController');

const { uploadFields } = require('../../../middleware/uploadMiddleware');
const { protect, restrictTo, maybeAuth } = require('../../auth/middleware/authMiddleware');
const buildBlockedPeriodRoutes = require('../../bookings/routes/blockedPeriodRoutes');
const {
    validateAdvertisementId,
    validateCreateAdvertisement,
    validateUpdateAdvertisement,
} = require('../middleware/advertisementMiddleware');
const {
    toggleWishlist,
} = require('../../wishlist/controllers/wishlistController');
const {
    createRoom,
    getRoomsByHotel,
    getAvailableRoomsForHotel,
} = require('../../rooms/controllers/roomController');

router.get('/', getAll);
router.get('/search', search);
router.post('/search', search);
router.get('/map', searchMap);
router.post('/map', searchMap);
router.get('/:id/suggestions', validateAdvertisementId, getSuggestions);
router.get('/:id/reviews', validateAdvertisementId, require('../../reviews/controllers/reviewController').listForListing);
router.get('/:id', validateAdvertisementId, getOne);
router.use(buildBlockedPeriodRoutes(protect));

router.post('/:id/wishlist', protect, validateAdvertisementId, toggleWishlist);
router.post('/:id/wishlist/toggle', protect, validateAdvertisementId, toggleWishlist);

// Hotel Rooms
router.get('/:id/rooms', maybeAuth, validateAdvertisementId, getRoomsByHotel);
router.get('/:id/available-rooms', maybeAuth, validateAdvertisementId, getAvailableRoomsForHotel);
router.post('/:id/rooms', protect, validateAdvertisementId, ...uploadFields([
    { name: 'images', maxCount: 6 },
    { name: 'image', maxCount: 1 },
    { name: 'spaceImages', maxCount: 24 },
], 'rooms'), createRoom);

const advertisementUploads = uploadFields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 20 },
    { name: 'spaceImages', maxCount: 32 },
], 'advertisements');

router.post('/', protect, restrictTo('admin'), ...advertisementUploads, validateCreateAdvertisement, create);
router.patch('/:id', protect, restrictTo('admin'), validateAdvertisementId, ...advertisementUploads, validateUpdateAdvertisement, update);
router.put('/:id', protect, restrictTo('admin'), validateAdvertisementId, ...advertisementUploads, validateUpdateAdvertisement, update);
router.delete('/:id', protect, restrictTo('admin'), validateAdvertisementId, remove);

module.exports = router;
