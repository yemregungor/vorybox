const axios = require('axios');

const tmdb = axios.create({
  baseURL: process.env.TMDB_BASE_URL,
  params: {
    api_key: process.env.TMDB_API_KEY,
    language: 'tr-TR'  // Türkçe içerik
  }
});

// Film keşfet — tür ve minimum puana göre filtrele
const discoverMovies = async (genreId, minRating, page = 1) => {
  const response = await tmdb.get('/discover/movie', {
    params: {
      with_genres: genreId,
      'vote_average.gte': minRating,
      'vote_count.gte': 100,  // Az oylanmış filmleri eleyelim
      sort_by: 'vote_average.desc',
      page
    }
  });
  return response.data;
};

// Film ara
const searchMovies = async (query, page = 1) => {
  const response = await tmdb.get('/search/movie', {
    params: { query, page }
  });
  return response.data;
};

// Film detayı
const getMovieDetail = async (tmdbId) => {
  const response = await tmdb.get(`/movie/${tmdbId}`, {
    params: {
      append_to_response: 'credits,videos'  // Oyuncu kadrosu ve fragman
    }
  });
  return response.data;
};

// Hangi platformda izlenebilir (Türkiye)
const getWatchProviders = async (tmdbId) => {
  const response = await tmdb.get(`/movie/${tmdbId}/watch/providers`);
  // TR verisini döndür, yoksa boş obje
  return response.data.results?.TR || {};
};

// Film türleri listesi
const getGenres = async () => {
  const response = await tmdb.get('/genre/movie/list');
  return response.data.genres;
};

module.exports = {
  discoverMovies,
  searchMovies,
  getMovieDetail,
  getWatchProviders,
  getGenres
};