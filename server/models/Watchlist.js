const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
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
  status: {
    type: String,
    enum: ['izleyeceğim', 'izliyorum', 'izledim'],  // Sadece bu üç değer kabul edilir
    default: 'izleyeceğim'
  }
}, {
  timestamps: true
});

// Aynı film iki kez eklenemesin
watchlistSchema.index({ userId: 1, tmdbId: 1 }, { unique: true });

module.exports = mongoose.model('Watchlist', watchlistSchema);