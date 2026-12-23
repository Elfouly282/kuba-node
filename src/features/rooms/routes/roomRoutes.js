const express = require('express');
const router = express.Router();

const {
    createRoom,
    getRoomsByHotel,
    getAvailableRoomsForHotel,
    getRoomById,
    updateRoom,
    deleteRoom,
} = require('../controllers/roomController');

const { protect, maybeAuth } = require('../../auth/middleware/authMiddleware');
const { uploadFields } = require('../../../middleware/uploadMiddleware');

const roomImagesUpload = uploadFields([
    { name: 'images', maxCount: 6 },
    { name: 'image', maxCount: 1 },
    { name: 'spaceImages', maxCount: 24 },
], 'rooms');

// Hotel-scoped endpoints
router.get('/hotel/:hotelId/available', maybeAuth, getAvailableRoomsForHotel);
router.get('/hotel/:hotelId', maybeAuth, getRoomsByHotel);
router.post('/hotel/:hotelId', protect, ...roomImagesUpload, createRoom);

// Individual Room endpoints
router.get('/:id', maybeAuth, getRoomById);
router.patch('/:id', protect, ...roomImagesUpload, updateRoom);
router.put('/:id', protect, ...roomImagesUpload, updateRoom);
router.delete('/:id', protect, deleteRoom);

module.exports = router;
