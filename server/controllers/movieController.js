const tmdbService = require('../services/tmdbService');

// GET /api/movies/genres
const getGenres = async (req, res) => {
  try {
    const genres = await tmdbService.getGenres();
    res.json(genres);
  } catch (error) {
    res.status(500).json({ message: 'Türler alınamadı', error: error.message });
  }
};

// GET /api/movies/discover?genreId=28&minRating=7&page=1
const discoverMovies = async (req, res) => {
  try {
    const { genreId, minRating = 6, page = 1 } = req.query;
    const data = await tmdbService.discoverMovies(genreId, minRating, page);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Filmler alınamadı', error: error.message });
  }
};

// GET /api/movies/search?q=inception
const searchMovies = async (req, res) => {
  try {
    const { q, page = 1 } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Arama terimi gerekli' });
    }

    const data = await tmdbService.searchMovies(q, page);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Arama başarısız', error: error.message });
  }
};

// GET /api/movies/:tmdbId
const getMovieDetail = async (req, res) => {
  try {
    const { tmdbId } = req.params;
    const movie = await tmdbService.getMovieDetail(tmdbId);
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: 'Film detayı alınamadı', error: error.message });
  }
};

// GET /api/movies/:tmdbId/providers
const getWatchProviders = async (req, res) => {
  try {
    const { tmdbId } = req.params;
    const providers = await tmdbService.getWatchProviders(tmdbId);
    res.json(providers);
  } catch (error) {
    res.status(500).json({ message: 'Platform bilgisi alınamadı', error: error.message });
  }
};

module.exports = {
  getGenres,
  discoverMovies,
  searchMovies,
  getMovieDetail,
  getWatchProviders
};