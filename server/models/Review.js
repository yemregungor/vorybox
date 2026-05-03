const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tmdbId: {
    type: Number,
    required: true
  },
  movieTitle: {
    type: String,
    required: true
  },
  moviePoster: {
    type: String,
    default: ''
  },
  rating: {
    type: Number,
    required: true,
    min: [1, 'Puan en az 1 olmalı'],
    max: [10, 'Puan en fazla 10 olabilir']
  },
  comment: {
    type: String,
    trim: true,
    maxlength: [1000, 'Yorum en fazla 1000 karakter olabilir']
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

reviewSchema.index({ userId: 1, tmdbId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);