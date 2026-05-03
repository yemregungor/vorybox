import { create } from 'zustand';
import api from '../services/api';

const useMovieStore = create((set, get) => ({
  movies: [],
  trendingMovies: [],
  recommendedMovies: [],
  recommendedGenreId: null,
  genres: [],
  selectedMovie: null,
  providers: null,
  similarMovies: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 0,
  lastQuery: { type: 'discover', genreId: '', minRating: 6 },

  fetchGenres: async () => {
    try {
      const { data } = await api.get('/movies/genres');
      set({ genres: data });
    } catch (error) {
      console.error('Türler alınamadı:', error);
    }
  },

  fetchTrending: async () => {
    try {
      const { data } = await api.get('/movies/trending');
      set({ trendingMovies: data.results });
    } catch (error) {
      console.error('Trend filmler alınamadı:', error);
    }
  },

  fetchRecommendations: async () => {
    try {
      const { data } = await api.get('/movies/recommendations');
      set({ recommendedMovies: data.movies, recommendedGenreId: data.basedOn });
    } catch (error) {
      console.error('Öneriler alınamadı:', error);
    }
  },

  discoverMovies: async (genreId, minRating, page = 1) => {
    set({ isLoading: true, error: null, lastQuery: { type: 'discover', genreId, minRating } });
    try {
      const { data } = await api.get('/movies/discover', {
        params: { genreId, minRating, page }
      });
      set((state) => ({
        movies: page === 1 ? data.results : [...state.movies, ...data.results],
        currentPage: data.page,
        totalPages: data.total_pages,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Filmler alınamadı', isLoading: false });
    }
  },

  searchMovies: async (query, page = 1) => {
    set({ isLoading: true, error: null, lastQuery: { type: 'search', query } });
    try {
      const { data } = await api.get('/movies/search', { params: { q: query, page } });
      set((state) => ({
        movies: page === 1 ? data.results : [...state.movies, ...data.results],
        currentPage: data.page,
        totalPages: data.total_pages,
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Arama başarısız', isLoading: false });
    }
  },

  loadMore: async () => {
    const { lastQuery, currentPage } = get();
    const nextPage = currentPage + 1;
    if (lastQuery.type === 'discover') {
      get().discoverMovies(lastQuery.genreId, lastQuery.minRating, nextPage);
    } else {
      get().searchMovies(lastQuery.query, nextPage);
    }
  },

  fetchMovieDetail: async (tmdbId) => {
    set({ isLoading: true, selectedMovie: null, similarMovies: [] });
    try {
      const { data } = await api.get(`/movies/${tmdbId}`);
      set({ selectedMovie: data, isLoading: false });
    } catch (error) {
      set({ error: 'Film detayı alınamadı', isLoading: false });
    }
  },

  fetchProviders: async (tmdbId) => {
    try {
      const { data } = await api.get(`/movies/${tmdbId}/providers`);
      set({ providers: data });
    } catch (error) {
      set({ providers: null });
    }
  },

  fetchSimilarMovies: async (tmdbId) => {
    try {
      const { data } = await api.get(`/movies/${tmdbId}/similar`);
      set({ similarMovies: data.results?.slice(0, 12) || [] });
    } catch (error) {
      set({ similarMovies: [] });
    }
  },

  clearMovies: () => set({ movies: [], currentPage: 1, totalPages: 0 }),
}));

export default useMovieStore;