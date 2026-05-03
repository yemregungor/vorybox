const express = require('express');
const router = express.Router();
const {
  getGenres,
  discoverMovies,
  searchMovies,
  getMovieDetail,
  getWatchProviders
} = require('../controllers/movieController');

router.get('/genres', getGenres);
router.get('/discover', discoverMovies);
router.get('/search', searchMovies);
router.get('/:tmdbId', getMovieDetail);
router.get('/:tmdbId/providers', getWatchProviders);

module.exports = router;