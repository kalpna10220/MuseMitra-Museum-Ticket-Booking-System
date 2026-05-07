const express = require('express');
const {
  getAllMuseums,
  getMuseumById,
  createMuseum,
  updateMuseum,
  deleteMuseum,
} = require('../controllers/museumController');
const { auth } = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public routes
router.get('/', getAllMuseums);
router.get('/:id', getMuseumById);

// Admin routes
router.post('/', auth, adminAuth, createMuseum);
router.put('/:id', auth, adminAuth, updateMuseum);
router.delete('/:id', auth, adminAuth, deleteMuseum);

module.exports = router;
