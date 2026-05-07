const Joi = require('joi');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const Museum = require('../models/Museum');
const Payment = require('../models/Payment');
const { processPayment } = require('../services/paymentService');

// Validation schema for booking
const bookingSchema = Joi.object({
  slotId: Joi.string().required(),
  numberOfTickets: Joi.number().integer().min(1).max(10).required(),
  paymentMethod: Joi.string().valid('card', 'upi', 'netbanking').default('card'),
});

/**
 * POST /api/bookings
 * Create a new booking (authenticated user)
 */
const createBooking = async (req, res, next) => {
  try {
    const { error, value } = bookingSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.details.map((d) => ({
          field: d.path.join('.'),
          message: d.message.replace(/"/g, ''),
        })),
      });
    }

    const { slotId, numberOfTickets, paymentMethod } = value;

    // Find the slot
    const slot = await Slot.findById(slotId).populate('museum');
    if (!slot || !slot.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Slot not found or no longer available.',
      });
    }

    // Check for duplicate booking (user already booked this slot)
    const existingBooking = await Booking.findOne({
      user: req.user._id,
      slot: slotId,
      status: { $in: ['pending', 'confirmed'] },
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: 'You already have a booking for this slot.',
      });
    }

    // Atomic slot update: increment bookedCount only if capacity allows
    const updatedSlot = await Slot.findOneAndUpdate(
      {
        _id: slotId,
        $expr: {
          $lte: [{ $add: ['$bookedCount', numberOfTickets] }, '$totalCapacity'],
        },
      },
      { $inc: { bookedCount: numberOfTickets } },
      { new: true }
    );

    if (!updatedSlot) {
      return res.status(400).json({
        success: false,
        message: `Not enough tickets available. Only ${slot.availableCount} remaining.`,
      });
    }

    const totalAmount = slot.museum.ticketPrice * numberOfTickets;

    // Create booking in pending status
    const booking = await Booking.create({
      user: req.user._id,
      museum: slot.museum._id,
      slot: slotId,
      numberOfTickets,
      totalAmount,
      status: 'pending',
    });

    // Process mock payment
    const paymentResult = await processPayment({
      amount: totalAmount,
      method: paymentMethod,
    });

    // Create payment record
    const payment = await Payment.create({
      booking: booking._id,
      user: req.user._id,
      amount: totalAmount,
      status: paymentResult.status,
      method: paymentMethod,
    });

    if (paymentResult.success) {
      // Payment succeeded — confirm booking
      booking.status = 'confirmed';
      booking.paymentId = payment._id;
      await booking.save();

      const populatedBooking = await Booking.findById(booking._id)
        .populate('museum', 'name location imageUrl')
        .populate('slot', 'date startTime endTime');

      res.status(201).json({
        success: true,
        message: 'Booking confirmed successfully!',
        data: {
          booking: populatedBooking,
          payment: {
            transactionId: payment.transactionId,
            amount: payment.amount,
            status: payment.status,
            method: payment.method,
          },
        },
      });
    } else {
      // Payment failed — rollback booking and slot
      booking.status = 'cancelled';
      booking.paymentId = payment._id;
      await booking.save();

      // Restore slot capacity
      await Slot.findByIdAndUpdate(slotId, {
        $inc: { bookedCount: -numberOfTickets },
      });

      res.status(402).json({
        success: false,
        message: 'Payment failed. Booking has been cancelled. Please try again.',
        data: {
          transactionId: payment.transactionId,
        },
      });
    }
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/bookings/:id
 * Cancel a booking (authenticated user, own booking only)
 */
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.',
      });
    }

    // Only the booking owner or admin can cancel
    if (
      booking.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You can only cancel your own bookings.',
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'This booking is already cancelled.',
      });
    }

    // Update booking status
    booking.status = 'cancelled';
    await booking.save();

    // Restore slot capacity
    await Slot.findByIdAndUpdate(booking.slot, {
      $inc: { bookedCount: -booking.numberOfTickets },
    });

    // Update payment status if exists
    if (booking.paymentId) {
      await Payment.findByIdAndUpdate(booking.paymentId, {
        status: 'failed',
      });
    }

    res.json({
      success: true,
      message: 'Booking cancelled successfully. Refund will be processed.',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/bookings/me
 * Get current user's bookings
 */
const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('museum', 'name location imageUrl ticketPrice')
      .populate('slot', 'date startTime endTime')
      .populate('paymentId', 'transactionId status method')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/admin/bookings
 * Get all bookings (admin only)
 */
const getAllBookings = async (req, res, next) => {
  try {
    const { status, museum } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (museum) filter.museum = museum;

    const bookings = await Booking.find(filter)
      .populate('user', 'name email')
      .populate('museum', 'name location')
      .populate('slot', 'date startTime endTime')
      .populate('paymentId', 'transactionId status amount method')
      .sort({ createdAt: -1 });

    // Calculate summary
    const summary = {
      total: bookings.length,
      confirmed: bookings.filter((b) => b.status === 'confirmed').length,
      cancelled: bookings.filter((b) => b.status === 'cancelled').length,
      pending: bookings.filter((b) => b.status === 'pending').length,
      totalRevenue: bookings
        .filter((b) => b.status === 'confirmed')
        .reduce((sum, b) => sum + b.totalAmount, 0),
    };

    res.json({
      success: true,
      count: bookings.length,
      summary,
      data: bookings,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createBooking, cancelBooking, getMyBookings, getAllBookings };
