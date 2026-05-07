const ChatLog = require('../models/ChatLog');
const { getResponse } = require('../../chatbot/chatbotService');

/**
 * POST /api/chat
 * Handle chatbot message
 */
const handleChat = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Message is required.',
      });
    }

    // Get chatbot response
    const result = getResponse(message.trim());

    // Log the conversation
    await ChatLog.create({
      user: req.user ? req.user._id : null,
      message: message.trim(),
      response: result.response,
      intent: result.intent,
    });

    res.json({
      success: true,
      data: {
        response: result.response,
        intent: result.intent,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { handleChat };
