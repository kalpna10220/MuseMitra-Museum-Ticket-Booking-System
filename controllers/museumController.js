const Joi = require('joi');
const Museum = require('../models/Museum');

// Validation schema for museum
const museumSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200).required(),
  description: Joi.string().trim().max(2000).required(),
  location: Joi.string().trim().required(),
  imageUrl: Joi.string().uri().optional(),
  ticketPrice: Joi.number().min(0).required(),
  openingHours: Joi.object({
    open: Joi.string().pattern(/^\d{2}:\d{2}$/).default('09:00'),
    close: Joi.string().pattern(/^\d{2}:\d{2}$/).default('17:00'),
  }).optional(),
  category: Joi.string()
    .valid('art', 'history', 'science', 'natural', 'cultural', 'other')
    .default('other'),
});

/**
 * GET /api/museums
 * List all active museums (public)
 */
const getAllMuseums = async (req, res, next) => {
  try {
    const { search, category, sort = '-createdAt' } = req.query;
    const filter = { isActive: true };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'all') {
      filter.category = category;
    }

    const museums = await Museum.find(filter).sort(sort);

    res.json({
      success: true,
      count: museums.length,
      data: museums,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/museums/:id
 * Get a single museum by ID (public)
 */
const getMuseumById = async (req, res, next) => {
  try {
    const museum = await Museum.findById(req.params.id);

    if (!museum || !museum.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Museum not found.',
      });
    }

    res.json({
      success: true,
      data: museum,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/admin/museums
 * Create a new museum (admin only)
 */
const createMuseum = async (req, res, next) => {
  try {
    const { error, value } = museumSchema.validate(req.body, {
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

    const museum = await Museum.create(value);

    res.status(201).json({
      success: true,
      message: 'Museum created successfully',
      data: museum,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/admin/museums/:id
 * Update a museum (admin only)
 */
const updateMuseum = async (req, res, next) => {
  try {
    const museum = await Museum.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!museum) {
      return res.status(404).json({
        success: false,
        message: 'Museum not found.',
      });
    }

    res.json({
      success: true,
      message: 'Museum updated successfully',
      data: museum,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/admin/museums/:id
 * Soft-delete a museum (admin only)
 */
const deleteMuseum = async (req, res, next) => {
  try {
    const museum = await Museum.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!museum) {
      return res.status(404).json({
        success: false,
        message: 'Museum not found.',
      });
    }

    res.json({
      success: true,
      message: 'Museum deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllMuseums,
  getMuseumById,
  createMuseum,
  updateMuseum,
  deleteMuseum,
};
