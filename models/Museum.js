const mongoose = require('mongoose');

const museumSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Museum name is required'],
    trim: true,
    maxlength: [200, 'Name cannot exceed 200 characters'],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters'],
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
  },
  imageUrl: {
    type: String,
    default: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=800',
  },
  ticketPrice: {
    type: Number,
    required: [true, 'Ticket price is required'],
    min: [0, 'Ticket price cannot be negative'],
  },
  openingHours: {
    open: { type: String, default: '09:00' },
    close: { type: String, default: '17:00' },
  },
  category: {
    type: String,
    enum: ['art', 'history', 'science', 'natural', 'cultural', 'other'],
    default: 'other',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for text search
museumSchema.index({ name: 'text', description: 'text', location: 'text' });

module.exports = mongoose.model('Museum', museumSchema);
