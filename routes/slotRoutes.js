const express = require('express');
const {
  getSlotsByMuseum,
  createSlot,
  updateSlot,
  deleteSlot,
} = require('../controllers/slotController');
const { auth } = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public route
router.get('/:museumId', getSlotsByMuseum);

// Admin routes
router.post('/', auth, adminAuth, createSlot);
router.put('/:id', auth, adminAuth, updateSlot);
router.delete('/:id', auth, adminAuth, deleteSlot);

module.exports = router;
