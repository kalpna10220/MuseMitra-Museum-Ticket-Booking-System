const express = require('express');
const {
  createBooking,
  cancelBooking,
  getMyBookings,
  getAllBookings,
} = require('../controllers/bookingController');
const { auth } = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// User routes
router.post('/', auth, createBooking);
router.get('/me', auth, getMyBookings);
router.delete('/:id', auth, cancelBooking);

// Admin routes
router.get('/admin', auth, adminAuth, getAllBookings);

module.exports = router;
