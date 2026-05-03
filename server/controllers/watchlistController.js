const Watchlist = require('../models/Watchlist');

// GET /api/watchlist — kullanıcının listesi
const getWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ message: 'Liste alınamadı', error: error.message });
  }
};

// POST /api/watchlist — listeye ekle
const addToWatchlist = async (req, res) => {
  try {
    const { tmdbId, movieTitle, moviePoster, status } = req.body;

    const item = await Watchlist.create({
      userId: req.user._id,
      tmdbId,
      movieTitle,
      moviePoster,
      status: status || 'izleyeceğim'
    });

    res.status(201).json(item);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Film zaten listenizde' });
    }
    res.status(500).json({ message: 'Listeye eklenemedi', error: error.message });
  }
};

// PUT /api/watchlist/:tmdbId — durumu güncelle
const updateStatus = async (req, res) => {
  try {
    const item = await Watchlist.findOneAndUpdate(
      { userId: req.user._id, tmdbId: req.params.tmdbId },
      { status: req.body.status },
      { new: true }  // güncellenmiş halini döndür
    );

    if (!item) {
      return res.status(404).json({ message: 'Film listenizde bulunamadı' });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Durum güncellenemedi', error: error.message });
  }
};

// DELETE /api/watchlist/:tmdbId — listeden çıkar
const removeFromWatchlist = async (req, res) => {
  try {
    const item = await Watchlist.findOneAndDelete({
      userId: req.user._id,
      tmdbId: req.params.tmdbId
    });

    if (!item) {
      return res.status(404).json({ message: 'Film listenizde bulunamadı' });
    }

    res.json({ message: 'Film listeden çıkarıldı' });
  } catch (error) {
    res.status(500).json({ message: 'Film listeden çıkarılamadı', error: error.message });
  }
};

module.exports = { getWatchlist, addToWatchlist, updateStatus, removeFromWatchlist };