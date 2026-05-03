const Review = require('../models/Review');

const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Yorumlar alınamadı', error: error.message });
  }
};

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ tmdbId: req.params.tmdbId })
      .populate('userId', 'username avatar')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Yorumlar alınamadı', error: error.message });
  }
};

const addReview = async (req, res) => {
  try {
    const { rating, comment, movieTitle, moviePoster } = req.body;
    const tmdbId = req.params.tmdbId;

    const review = await Review.create({
      userId: req.user._id,
      tmdbId,
      movieTitle,
      moviePoster,
      rating,
      comment
    });

    await review.populate('userId', 'username avatar');
    res.status(201).json(review);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Bu filme zaten yorum yaptınız' });
    }
    res.status(500).json({ message: 'Yorum eklenemedi', error: error.message });
  }
};

const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({ message: 'Yorum bulunamadı' });
    }

    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Bu işlem için yetkiniz yok' });
    }

    const { rating, comment } = req.body;
    review.rating = rating ?? review.rating;
    review.comment = comment ?? review.comment;
    await review.save();

    res.json(review);
  } catch (error) {
    res.status(500).json({ message: 'Yorum güncellenemedi', error: error.message });
  }
};

const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({ message: 'Yorum bulunamadı' });
    }

    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Bu işlem için yetkiniz yok' });
    }

    await review.deleteOne();
    res.json({ message: 'Yorum silindi' });
  } catch (error) {
    res.status(500).json({ message: 'Yorum silinemedi', error: error.message });
  }
};

// POST /api/reviews/:reviewId/like — beğen / beğeniyi geri al
const toggleLike = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({ message: 'Yorum bulunamadı' });
    }

    const userId = req.user._id;
    const alreadyLiked = review.likes.includes(userId);

    if (alreadyLiked) {
      review.likes = review.likes.filter((id) => id.toString() !== userId.toString());
    } else {
      review.likes.push(userId);
    }

    await review.save();
    res.json({ likes: review.likes.length, liked: !alreadyLiked });
  } catch (error) {
    res.status(500).json({ message: 'Beğeni işlemi başarısız', error: error.message });
  }
};

module.exports = { getReviews, addReview, updateReview, deleteReview, getMyReviews, toggleLike };