const express = require('express');
const { handleChat } = require('../controllers/chatController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Chat route — optional auth (works for both logged in and anonymous users)
router.post('/', optionalAuth, handleChat);

module.exports = router;
