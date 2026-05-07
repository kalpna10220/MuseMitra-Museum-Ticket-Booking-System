const Payment = require('../models/Payment');

/**
 * GET /api/payments/:id
 * Get payment details (for user's own payments)
 */
const getPaymentById = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id).populate(
      'booking',
      'status numberOfTickets totalAmount'
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found.',
      });
    }

    // Only the payment owner or admin can view
    if (
      payment.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied.',
      });
    }

    res.json({
      success: true,
      data: payment,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPaymentById };
