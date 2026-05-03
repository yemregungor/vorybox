const express = require('express');
const router = express.Router();
const { getWatchlist, addToWatchlist, updateStatus, removeFromWatchlist } = require('../controllers/watchlistController');
const { protect } = require('../middleware/auth');

router.use(protect);  // tüm watchlist route'ları korumalı

router.get('/', getWatchlist);
router.post('/', addToWatchlist);
router.put('/:tmdbId', updateStatus);
router.delete('/:tmdbId', removeFromWatchlist);

module.exports = router;