const Joi = require('joi');
const Slot = require('../models/Slot');
const Museum = require('../models/Museum');

// Validation schema for slot
const slotSchema = Joi.object({
  museum: Joi.string().required(),
  date: Joi.date().required(),
  startTime: Joi.string()
    .pattern(/^\d{2}:\d{2}$/)
    .required(),
  endTime: Joi.string()
    .pattern(/^\d{2}:\d{2}$/)
    .required(),
  totalCapacity: Joi.number().integer().min(1).max(500).required(),
});

/**
 * GET /api/slots/:museumId
 * Get available slots for a museum (public)
 */
const getSlotsByMuseum = async (req, res, next) => {
  try {
    const { museumId } = req.params;
    const { date } = req.query;

    // Verify museum exists
    const museum = await Museum.findById(museumId);
    if (!museum || !museum.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Museum not found.',
      });
    }

    const filter = { museum: museumId, isActive: true };

    // Filter by date if provided
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      filter.date = { $gte: startOfDay, $lte: endOfDay };
    } else {
      // Default: show today and future slots
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      filter.date = { $gte: today };
    }

    const slots = await Slot.find(filter)
      .sort({ date: 1, startTime: 1 })
      .populate('museum', 'name ticketPrice');

    res.json({
      success: true,
      count: slots.length,
      data: slots,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/admin/slots
 * Create a new slot (admin only)
 */
const createSlot = async (req, res, next) => {
  try {
    const { error, value } = slotSchema.validate(req.body, {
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

    // Verify museum exists
    const museum = await Museum.findById(value.museum);
    if (!museum) {
      return res.status(404).json({
        success: false,
        message: 'Museum not found.',
      });
    }

    const slot = await Slot.create(value);

    res.status(201).json({
      success: true,
      message: 'Slot created successfully',
      data: slot,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/admin/slots/:id
 * Update a slot (admin only)
 */
const updateSlot = async (req, res, next) => {
  try {
    const slot = await Slot.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: 'Slot not found.',
      });
    }

    res.json({
      success: true,
      message: 'Slot updated successfully',
      data: slot,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/admin/slots/:id
 * Soft-delete a slot (admin only)
 */
const deleteSlot = async (req, res, next) => {
  try {
    const slot = await Slot.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: 'Slot not found.',
      });
    }

    res.json({
      success: true,
      message: 'Slot deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSlotsByMuseum, createSlot, updateSlot, deleteSlot };
