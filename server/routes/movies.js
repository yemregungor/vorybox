const express = require('express');
const router = express.Router();
const {
  getGenres,
  discoverMovies,
  searchMovies,
  getMovieDetail,
  getWatchProviders,
  getTrending,
  getSimilarMovies,
  getRecommendations,
} = require('../controllers/movieController');
const { protect } = require('../middleware/auth');

router.get('/genres', getGenres);
router.get('/trending', getTrending);
router.get('/discover', discoverMovies);
router.get('/search', searchMovies);
router.get('/recommendations', protect, getRecommendations);
router.get('/:tmdbId/providers', getWatchProviders);
router.get('/:tmdbId/similar', getSimilarMovies);
router.get('/:tmdbId', getMovieDetail);

module.exports = router;