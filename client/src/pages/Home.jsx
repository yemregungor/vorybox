import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Flame, Sparkles, ChevronRight, Star, SlidersHorizontal } from 'lucide-react';
import useMovieStore from '../store/movieStore';
import useAuthStore from '../store/authStore';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';

function MovieCard({ movie, onClick }) {
  return (
    <div onClick={onClick} className="cursor-pointer group relative">
      <div className="relative overflow-hidden rounded-xl aspect-[2/3]">
        {movie.poster_path ? (
          <img
            src={`${POSTER_BASE}${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gray-900 flex items-center justify-center">
            <span className="text-4xl">🎬</span>
          </div>
        )}
        {/* Sinematik hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-3">
          <p className="text-white font-semibold text-sm line-clamp-2 leading-tight">{movie.title}</p>
          <p className="text-gray-400 text-xs mt-1">{movie.release_date?.split('-')[0]}</p>
        </div>
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-yellow-400 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
          <Star size={9} fill="currentColor" />
          {movie.vote_average?.toFixed(1)}
        </div>
      </div>
    </div>
  );
}

function HeroBackdrop({ movies }) {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);

  const backdrops = movies
    .filter((m) => m.backdrop_path)
    .slice(0, 6);

  useEffect(() => {
    if (backdrops.length === 0) return;
    const interval = setInterval(() => {
      setPrev(current);
      setCurrent((c) => (c + 1) % backdrops.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [current, backdrops.length]);

  if (backdrops.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {backdrops.map((movie, i) => (
        <div
          key={movie.id}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={`${BACKDROP_BASE}${movie.backdrop_path}`}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      ))}
      {/* Katmanlı overlay — sinematik his */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
    </div>
  );
}

function Home() {
  const {
    movies, trendingMovies, recommendedMovies, recommendedGenreId, genres,
    isLoading, currentPage, totalPages,
    fetchGenres, fetchTrending, fetchRecommendations,
    discoverMovies, searchMovies, loadMore
  } = useMovieStore();

  const { token } = useAuthStore();
  const [selectedGenre, setSelectedGenre] = useState('');
  const [minRating, setMinRating] = useState(6);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGenres();
    fetchTrending();
    discoverMovies('', 6);
  }, []);

  useEffect(() => {
    if (token) fetchRecommendations();
  }, [token]);

  const handleDiscover = () => {
    setActiveSearch('');
    setShowFilters(false);
    discoverMovies(selectedGenre, minRating);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setActiveSearch(searchQuery);
    searchMovies(searchQuery);
  };

  const handleGenreClick = (genreId) => {
    setSelectedGenre(String(genreId));
    setActiveSearch('');
    discoverMovies(genreId, minRating);
  };

  const recommendedGenreName = genres.find(
    (g) => String(g.id) === String(recommendedGenreId)
  )?.name;

  const heroMovies = trendingMovies.length > 0 ? trendingMovies : movies;

  return (
    <div className="bg-gray-950 min-h-screen">

      {/* Hero */}
      <div className="relative min-h-[520px] flex items-center justify-center overflow-hidden">
        <HeroBackdrop movies={heroMovies} />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center py-20">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <Flame size={12} />
            Her hafta güncellenen öneriler
          </div>
          <h1 className="text-5xl sm:text-6xl font-black mb-4 leading-tight tracking-tight">
            Seni bekleyen filmleri{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              keşfet
            </span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Türe ve puana göre filtrele, izleme listeni oluştur, yorumlarını paylaş.
          </p>
          <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Film, yönetmen veya oyuncu ara..."
                className="w-full bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl pl-11 pr-5 py-4 focus:outline-none focus:border-red-500/50 focus:bg-white/15 transition text-base placeholder-gray-500"
              />
            </div>
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-500 active:bg-red-700 px-7 py-4 rounded-2xl font-semibold transition text-base shadow-lg shadow-red-900/30"
            >
              Ara
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Kişiselleştirilmiş Öneriler */}
        {token && recommendedMovies.length > 0 && recommendedGenreId && !activeSearch && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Sparkles size={20} className="text-yellow-400" />
                  Senin İçin
                </h2>
                {recommendedGenreName && (
                  <p className="text-gray-500 text-xs mt-1">
                    <span className="text-red-400">{recommendedGenreName}</span> türünü seviyorsun
                  </p>
                )}
              </div>
              <button
                onClick={() => handleGenreClick(recommendedGenreId)}
                className="text-gray-500 hover:text-white text-xs flex items-center gap-1 transition"
              >
                Tümünü gör <ChevronRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {recommendedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Trend Filmler */}
        {trendingMovies.length > 0 && !activeSearch && (
          <section className="mb-12">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Flame size={20} className="text-orange-400" />
              Bu Hafta Trend
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-3">
              {trendingMovies.slice(0, 12).map((movie, index) => (
                <div
                  key={movie.id}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                  className="flex-shrink-0 w-28 cursor-pointer group"
                >
                  <div className="relative overflow-hidden rounded-xl aspect-[2/3]">
                    {movie.poster_path ? (
                      <img
                        src={`${POSTER_BASE}${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-900 rounded-xl flex items-center justify-center">
                        <span className="text-xl">🎬</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-1.5 left-2">
                      <span className="text-3xl font-black text-white/15 leading-none select-none">
                        {index + 1}
                      </span>
                    </div>
                    <div className="absolute top-1.5 right-1.5 bg-black/70 text-yellow-400 text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      <Star size={8} fill="currentColor" />
                      {movie.vote_average?.toFixed(1)}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 group-hover:text-gray-300 transition leading-tight">
                    {movie.title}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tür seçimi */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
          <button
            onClick={() => handleGenreClick('')}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition ${
              selectedGenre === ''
                ? 'bg-red-600 text-white'
                : 'bg-gray-800/80 text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            Tümü
          </button>
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => handleGenreClick(genre.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition ${
                selectedGenre === String(genre.id)
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-800/80 text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {genre.name}
            </button>
          ))}
        </div>

        {/* Filtre toggle */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 text-sm px-4 py-2 rounded-xl border transition ${
              showFilters
                ? 'border-red-500/50 text-red-400 bg-red-500/10'
                : 'border-gray-800 text-gray-400 hover:text-white hover:border-gray-600'
            }`}
          >
            <SlidersHorizontal size={15} />
            Filtrele
            {minRating > 1 && (
              <span className="bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full">
                {minRating}+
              </span>
            )}
          </button>
          <p className="text-gray-600 text-sm">
            <span className="text-gray-400 font-medium">{movies.length}</span> film
          </p>
        </div>

        {/* Filtre paneli */}
        {showFilters && (
          <div className="bg-gray-900/60 backdrop-blur-sm border border-gray-800/60 rounded-2xl p-5 mb-6 flex flex-wrap gap-6 items-end">
            <div className="flex-1 min-w-48">
              <label className="block text-sm text-gray-400 mb-3">
                Minimum Puan:{' '}
                <span className="text-white font-bold">{minRating}</span>
                <span className="text-gray-600 text-xs ml-1">/ 9</span>
              </label>
              <input
                type="range" min="1" max="9" step="0.5"
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className="w-full accent-red-500"
              />
              <div className="flex justify-between text-xs text-gray-700 mt-1">
                <span>Düşük</span>
                <span>Yüksek</span>
              </div>
            </div>
            <button
              onClick={handleDiscover}
              className="bg-red-600 hover:bg-red-500 px-7 py-2.5 rounded-xl font-semibold transition text-sm"
            >
              Uygula
            </button>
          </div>
        )}

        {/* Başlık */}
        {activeSearch && (
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-lg font-semibold text-gray-300">
              &ldquo;{activeSearch}&rdquo; için sonuçlar
            </h2>
            <button
              onClick={() => {
                setActiveSearch('');
                setSearchQuery('');
                discoverMovies('', 6);
              }}
              className="text-xs text-gray-600 hover:text-gray-400 transition"
            >
              Temizle ✕
            </button>
          </div>
        )}

        {/* Film grid */}
        {isLoading && movies.length === 0 ? (
          <div className="flex justify-center items-center py-32">
            <div className="w-10 h-10 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 mb-8">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                />
              ))}
            </div>

            {currentPage < totalPages && (
              <div className="flex justify-center mb-12">
                <button
                  onClick={loadMore}
                  disabled={isLoading}
                  className="bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 disabled:opacity-50 px-10 py-3.5 rounded-2xl font-medium transition flex items-center gap-3 text-sm text-gray-300 hover:text-white"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                      Yükleniyor...
                    </>
                  ) : (
                    <>
                      Daha Fazla Film Yükle
                      <ChevronRight size={16} />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Home;