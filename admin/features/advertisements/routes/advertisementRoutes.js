const express = require('express');
const router = express.Router();

const advertisementController = require('../controllers/advertisementController');
const {
    getAll,
    search,
    searchMap,
    getOne,
    create,
    update,
    remove,
    assignOwner,
    removeOwner,
    addImages,
    deleteImage,
    setMainImage,
} = advertisementController;

const { uploadMultiple, uploadFields } = require('../../../middleware/uploadMiddleware');
const { protectAdmin, requireAdmin, maybeAuth } = require('../../../middleware/authMiddleware');
const buildBlockedPeriodRoutes = require('../../../../src/features/bookings/routes/blockedPeriodRoutes');
const {
    createRoom,
    getRoomsByHotel,
    getAvailableRoomsForHotel,
} = require('../../../../src/features/rooms/controllers/roomController');

router.get('/', maybeAuth, getAll);
router.get('/search', maybeAuth, search);
router.post('/search', maybeAuth, search);
router.get('/map', maybeAuth, searchMap);
router.post('/map', maybeAuth, searchMap);
router.get('/:id/reviews', maybeAuth, require('../../../../src/features/reviews/controllers/reviewController').listForListing);
router.get('/:id/rooms', maybeAuth, getRoomsByHotel);
router.get('/:id/available-rooms', maybeAuth, getAvailableRoomsForHotel);
router.post('/:id/rooms', protectAdmin, ...uploadFields([
    { name: 'images', maxCount: 6 },
    { name: 'image', maxCount: 1 },
    { name: 'spaceImages', maxCount: 24 },
], 'rooms'), createRoom);
router.get('/:id', maybeAuth, getOne);
router.use(buildBlockedPeriodRoutes(protectAdmin));
const advertisementUploads = uploadFields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 20 },
    { name: 'spaceImages', maxCount: 32 },
], 'advertisements');

router.post('/', protectAdmin, requireAdmin, ...advertisementUploads, create);
router.patch('/:id', protectAdmin, ...advertisementUploads, update);
router.put('/:id', protectAdmin, ...advertisementUploads, update);
router.delete('/:id', protectAdmin, remove);

// Owner management (Super Admin only)
router.post('/:id/owner', protectAdmin, requireAdmin, assignOwner);
router.delete('/:id/owner', protectAdmin, requireAdmin, removeOwner);

// Image management (Admin or Owner)
router.post('/:id/images', protectAdmin, ...uploadMultiple('images', 20, 'advertisements'), addImages);
router.delete('/:id/images', protectAdmin, deleteImage);
router.patch('/:id/set-main-image', protectAdmin, setMainImage);

module.exports = router;
