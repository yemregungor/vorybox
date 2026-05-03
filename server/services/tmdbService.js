const axios = require('axios');

const tmdb = axios.create({
  baseURL: process.env.TMDB_BASE_URL,
  params: {
    api_key: process.env.TMDB_API_KEY,
    language: 'tr-TR'
  }
});

const discoverMovies = async (genreId, minRating, page = 1) => {
  const response = await tmdb.get('/discover/movie', {
    params: {
      with_genres: genreId,
      'vote_average.gte': minRating,
      'vote_count.gte': 1000,
      sort_by: 'vote_average.desc',
      page
    }
  });
  return response.data;
};

const searchMovies = async (query, page = 1) => {
  const response = await tmdb.get('/search/movie', {
    params: { query, page }
  });
  return response.data;
};

const getMovieDetail = async (tmdbId) => {
  const response = await tmdb.get(`/movie/${tmdbId}`, {
    params: { append_to_response: 'credits,videos' }
  });
  return response.data;
};

const getWatchProviders = async (tmdbId) => {
  const response = await tmdb.get(`/movie/${tmdbId}/watch/providers`);
  return response.data.results?.TR || {};
};

const getGenres = async () => {
  const response = await tmdb.get('/genre/movie/list');
  return response.data.genres;
};

const getTrending = async () => {
  const response = await tmdb.get('/trending/movie/week');
  return response.data;
};

const getSimilarMovies = async (tmdbId) => {
  const response = await tmdb.get(`/movie/${tmdbId}/similar`);
  return response.data;
};

module.exports = {
  discoverMovies,
  searchMovies,
  getMovieDetail,
  getWatchProviders,
  getGenres,
  getTrending,
  getSimilarMovies,
};