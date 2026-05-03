import { create } from 'zustand';
import api from '../services/api';

const useMovieStore = create((set) => ({
  movies: [],
  genres: [],
  selectedMovie: null,
  providers: null,
  isLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 0,

  fetchGenres: async () => {
    try {
      const { data } = await api.get('/movies/genres');
      set({ genres: data });
    } catch (error) {
      console.error('Türler alınamadı:', error);
    }
  },

  discoverMovies: async (genreId, minRating, page = 1) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get('/movies/discover', {
        params: { genreId, minRating, page }
      });
      set({
        movies: data.results,
        currentPage: data.page,
        totalPages: data.total_pages,
        isLoading: false
      });
    } catch (error) {
      set({ error: 'Filmler alınamadı', isLoading: false });
    }
  },

  searchMovies: async (query) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get('/movies/search', { params: { q: query } });
      set({ movies: data.results, isLoading: false });
    } catch (error) {
      set({ error: 'Arama başarısız', isLoading: false });
    }
  },

  fetchMovieDetail: async (tmdbId) => {
    set({ isLoading: true, selectedMovie: null });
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

  clearMovies: () => set({ movies: [], currentPage: 1, totalPages: 0 }),
}));

export default useMovieStore;