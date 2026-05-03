const tmdbService = require('../services/tmdbService');
const Watchlist = require('../models/Watchlist');

const getGenres = async (req, res) => {
  try {
    const genres = await tmdbService.getGenres();
    res.json(genres);
  } catch (error) {
    res.status(500).json({ message: 'Türler alınamadı', error: error.message });
  }
};

const discoverMovies = async (req, res) => {
  try {
    const { genreId, minRating = 6, page = 1 } = req.query;
    const data = await tmdbService.discoverMovies(genreId, minRating, page);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Filmler alınamadı', error: error.message });
  }
};

const searchMovies = async (req, res) => {
  try {
    const { q, page = 1 } = req.query;
    if (!q) return res.status(400).json({ message: 'Arama terimi gerekli' });
    const data = await tmdbService.searchMovies(q, page);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Arama başarısız', error: error.message });
  }
};

const getMovieDetail = async (req, res) => {
  try {
    const { tmdbId } = req.params;
    const movie = await tmdbService.getMovieDetail(tmdbId);
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: 'Film detayı alınamadı', error: error.message });
  }
};

const getWatchProviders = async (req, res) => {
  try {
    const { tmdbId } = req.params;
    const providers = await tmdbService.getWatchProviders(tmdbId);
    res.json(providers);
  } catch (error) {
    res.status(500).json({ message: 'Platform bilgisi alınamadı', error: error.message });
  }
};

const getTrending = async (req, res) => {
  try {
    const data = await tmdbService.getTrending();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Trend filmler alınamadı', error: error.message });
  }
};

const getSimilarMovies = async (req, res) => {
  try {
    const { tmdbId } = req.params;
    const data = await tmdbService.getSimilarMovies(tmdbId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Benzer filmler alınamadı', error: error.message });
  }
};

// GET /api/movies/recommendations — kişiselleştirilmiş öneriler
const getRecommendations = async (req, res) => {
  try {
    // Kullanıcının izlediği filmleri al
    const watched = await Watchlist.find({
      userId: req.user._id,
      status: 'izledim'
    });

    // İzlenen film yoksa trend filmleri döndür
    if (watched.length === 0) {
      const trending = await tmdbService.getTrending();
      return res.json({
        movies: trending.results,
        basedOn: null
      });
    }

    // İzlenen filmlerin detaylarını çek ve tür frekanslarını hesapla
    const genreFrequency = {};
    
    await Promise.all(
      watched.slice(0, 10).map(async (item) => {
        try {
          const detail = await tmdbService.getMovieDetail(item.tmdbId);
          detail.genres?.forEach((g) => {
            genreFrequency[g.id] = (genreFrequency[g.id] || 0) + 1;
          });
        } catch (err) {
          // Film detayı alınamazsa geç
        }
      })
    );

    // En çok izlenen türü bul
    const topGenreId = Object.entries(genreFrequency)
      .sort((a, b) => b[1] - a[1])[0]?.[0];

    if (!topGenreId) {
      const trending = await tmdbService.getTrending();
      return res.json({ movies: trending.results, basedOn: null });
    }

    // O türde film öner, zaten izlenenleri filtrele
    const watchedIds = watched.map((w) => w.tmdbId);
    const recommended = await tmdbService.discoverMovies(topGenreId, 7, 1);
    const filtered = recommended.results.filter(
      (m) => !watchedIds.includes(m.id)
    ).slice(0, 12);

    res.json({
      movies: filtered,
      basedOn: topGenreId,
    });
  } catch (error) {
    res.status(500).json({ message: 'Öneriler alınamadı', error: error.message });
  }
};

module.exports = {
  getGenres,
  discoverMovies,
  searchMovies,
  getMovieDetail,
  getWatchProviders,
  getTrending,
  getSimilarMovies,
  getRecommendations,
};