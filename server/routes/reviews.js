const express = require('express');
const router = express.Router();
const {
  getReviews, addReview, updateReview,
  deleteReview, getMyReviews, toggleLike
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.get('/user/me', protect, getMyReviews);
router.get('/:tmdbId', getReviews);
router.post('/:tmdbId', protect, addReview);
router.put('/:reviewId', protect, updateReview);
router.delete('/:reviewId', protect, deleteReview);
router.post('/:reviewId/like', protect, toggleLike);

module.exports = router;