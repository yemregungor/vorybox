import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useMovieStore from '../store/movieStore';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

function Home() {
  const { movies, genres, isLoading, fetchGenres, discoverMovies, searchMovies, clearMovies } = useMovieStore();
  const [selectedGenre, setSelectedGenre] = useState('');
  const [minRating, setMinRating] = useState(6);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState('discover'); // 'discover' | 'search'
  const navigate = useNavigate();

  useEffect(() => {
    fetchGenres();
    discoverMovies('', 6);
  }, []);

  const handleDiscover = () => {
    setMode('discover');
    discoverMovies(selectedGenre, minRating);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setMode('search');
    searchMovies(searchQuery);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Arama */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Film ara..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-5 py-3 focus:outline-none focus:border-red-500 transition text-lg"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition"
        >
          Ara
        </button>
      </form>

      {/* Filtreler */}
      <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
        <h2 className="text-lg font-semibold mb-4 text-gray-300">Film Keşfet</h2>
        <div className="flex flex-wrap gap-4 items-end">

          {/* Tür seçimi */}
          <div className="flex-1 min-w-48">
            <label className="block text-sm text-gray-400 mb-2">Tür</label>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500 transition"
            >
              <option value="">Tüm Türler</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>

          {/* Minimum puan */}
          <div className="flex-1 min-w-48">
            <label className="block text-sm text-gray-400 mb-2">
              Minimum Puan: <span className="text-red-400 font-bold">{minRating}</span>
            </label>
            <input
              type="range"
              min="1"
              max="9"
              step="0.5"
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              className="w-full accent-red-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1</span>
              <span>9</span>
            </div>
          </div>

          <button
            onClick={handleDiscover}
            className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-xl font-semibold transition"
          >
            Keşfet
          </button>
        </div>
      </div>

      {/* Sonuçlar */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          <p className="text-gray-400 mb-4">{movies.length} film bulundu</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {movies.map((movie) => (
              <div
                key={movie.id}
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="cursor-pointer group"
              >
                <div className="relative overflow-hidden rounded-xl">
                  {movie.poster_path ? (
                    <img
                      src={`${POSTER_BASE}${movie.poster_path}`}
                      alt={movie.title}
                      className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full aspect-[2/3] bg-gray-800 flex items-center justify-center rounded-xl">
                      <span className="text-4xl">🎬</span>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-black/80 text-yellow-400 text-xs font-bold px-2 py-1 rounded-lg">
                    ⭐ {movie.vote_average?.toFixed(1)}
                  </div>
                </div>
                <div className="mt-2 px-1">
                  <h3 className="font-medium text-sm line-clamp-2 group-hover:text-red-400 transition">
                    {movie.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {movie.release_date?.split('-')[0]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;