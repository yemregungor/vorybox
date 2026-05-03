import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Calendar, Users, Play, BookMarked, Trash2, ThumbsUp, ExternalLink } from 'lucide-react';
import useMovieStore from '../store/movieStore';
import useAuthStore from '../store/authStore';
import api from '../services/api';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';
const PLATFORM_LINKS = {
  'Netflix': 'https://www.netflix.com',
  'Amazon Prime Video': 'https://www.primevideo.com',
  'Disney Plus': 'https://www.disneyplus.com',
  'HBO Max': 'https://www.max.com',
  'Apple TV': 'https://tv.apple.com',
  'Apple TV Store': 'https://tv.apple.com',
  'Google Play Movies': 'https://play.google.com/store/movies',
  'YouTube Premium': 'https://www.youtube.com',
  'Mubi': 'https://mubi.com',
  'TV+': 'https://www.tvplus.com.tr',
  'Gain': 'https://www.gain.tv',
  'BluTV': 'https://www.blutv.com',
  'Exxen': 'https://www.exxen.com',
  'Tabii': 'https://www.tabii.com',
};

const getPlatformLink = (providerName) => {
  return PLATFORM_LINKS[providerName] || providers?.link || '#';
};

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    selectedMovie, providers, similarMovies, isLoading,
    fetchMovieDetail, fetchProviders, fetchSimilarMovies
  } = useMovieStore();
  const { token, user } = useAuthStore();

  const [reviews, setReviews] = useState([]);
  const [watchlistStatus, setWatchlistStatus] = useState(null);
  const [rating, setRating] = useState(8);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchMovieDetail(id);
    fetchProviders(id);
    fetchSimilarMovies(id);
    fetchReviews();
    if (token) checkWatchlist();
  }, [id]);

  const fetchReviews = async () => {
    try {
      const { data } = await api.get(`/reviews/${id}`);
      setReviews(data);
    } catch (err) {
      console.error(err);
    }
  };

  const checkWatchlist = async () => {
    try {
      const { data } = await api.get('/watchlist');
      const item = data.find((w) => w.tmdbId === Number(id));
      if (item) setWatchlistStatus(item.status);
      else setWatchlistStatus(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleWatchlist = async (status) => {
    try {
      if (watchlistStatus) {
        await api.put(`/watchlist/${id}`, { status });
      } else {
        await api.post('/watchlist', {
          tmdbId: Number(id),
          movieTitle: selectedMovie.title,
          moviePoster: selectedMovie.poster_path,
          status,
        });
      }
      setWatchlistStatus(status);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveWatchlist = async () => {
    try {
      await api.delete(`/watchlist/${id}`);
      setWatchlistStatus(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setReviewError('');
    try {
      await api.post(`/reviews/${id}`, {
        rating,
        comment,
        movieTitle: selectedMovie.title,
        moviePoster: selectedMovie.poster_path,
      });
      setComment('');
      setRating(8);
      fetchReviews();
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Yorum eklenemedi');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await api.delete(`/reviews/${reviewId}`);
      fetchReviews();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = async (review) => {
    if (!token) return navigate('/login');
    try {
      const { data } = await api.post(`/reviews/${review._id}/like`);
      setReviews((prev) =>
        prev.map((r) => {
          if (r._id !== review._id) return r;
          const newLikes = data.liked
            ? [...(r.likes || []), user._id]
            : (r.likes || []).filter((id) => id !== user._id);
          return { ...r, likes: newLikes };
        })
      );
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading || !selectedMovie) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const trailer = selectedMovie.videos?.results?.find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  );
  const userReview = reviews.find((r) => r.userId._id === user?._id);
  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;
  const director = selectedMovie.credits?.crew?.find((c) => c.job === 'Director');

  return (
    <div>
      {selectedMovie.backdrop_path && (
        <div className="relative h-80 overflow-hidden">
          <img
            src={`${BACKDROP_BASE}${selectedMovie.backdrop_path}`}
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-400 hover:text-white mb-6 flex items-center gap-2 transition"
        >
          &larr; Geri
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0">
            {selectedMovie.poster_path ? (
              <img
                src={`${POSTER_BASE}${selectedMovie.poster_path}`}
                alt={selectedMovie.title}
                className="w-56 rounded-2xl shadow-2xl"
              />
            ) : (
              <div className="w-56 aspect-[2/3] bg-gray-800 rounded-2xl flex items-center justify-center">
                <span className="text-5xl">🎬</span>
              </div>
            )}
            {trailer && (
              <button
                onClick={() => setShowTrailer(true)}
                className="w-full mt-3 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2"
              >
                <Play size={18} fill="white" />
                Fragmanı İzle
              </button>
            )}
          </div>

          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{selectedMovie.title}</h1>
            {selectedMovie.tagline && (
              <p className="text-gray-400 italic mb-4">&ldquo;{selectedMovie.tagline}&rdquo;</p>
            )}

            <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {selectedMovie.release_date?.split('-')[0]}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {selectedMovie.runtime} dk
              </span>
              <span className="flex items-center gap-1 text-yellow-400 font-bold">
                <Star size={14} fill="currentColor" />
                {selectedMovie.vote_average?.toFixed(1)}
              </span>
              <span className="flex items-center gap-1">
                <Users size={14} />
                {selectedMovie.vote_count?.toLocaleString()} oy
              </span>
              {avgRating && (
                <span className="flex items-center gap-1 text-green-400 font-bold">
                  <Star size={14} fill="currentColor" />
                  {avgRating} kullanıcı puanı
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {selectedMovie.genres?.map((g) => (
                <span key={g.id} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                  {g.name}
                </span>
              ))}
            </div>

            <p className="text-gray-300 leading-relaxed mb-6">{selectedMovie.overview}</p>

            {selectedMovie.credits?.cast?.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-1">
                  <Users size={14} /> Oyuncular
                </h3>
                <p className="text-gray-300 text-sm">
                  {selectedMovie.credits.cast.slice(0, 5).map((c) => c.name).join(', ')}
                </p>
              </div>
            )}

            {director && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-1">Yönetmen</h3>
                <p className="text-gray-300 text-sm">{director.name}</p>
              </div>
            )}

            {token && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-1">
                  <BookMarked size={14} /> Listem
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['izleyeceğim', 'izliyorum', 'izledim'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleWatchlist(status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                        watchlistStatus === status
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      {status === 'izleyeceğim' ? '🔖 İzleyeceğim' : status === 'izliyorum' ? '▶️ İzliyorum' : '✅ İzledim'}
                    </button>
                  ))}
                  {watchlistStatus && (
                    <button
                      onClick={handleRemoveWatchlist}
                      className="px-4 py-2 rounded-lg text-sm bg-gray-800 text-red-400 hover:bg-gray-700 transition flex items-center gap-1"
                    >
                      <Trash2 size={14} />
                      Listeden Çıkar
                    </button>
                  )}
                </div>
              </div>
            )}

            {providers && (providers.flatrate || providers.rent) && (
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-1">
                  <ExternalLink size={14} /> Türkiye&apos;de İzle
                </h3>
                <div className="flex flex-wrap gap-2">
                  {providers.flatrate && providers.flatrate.map((p) => (
                    <a
                      key={p.provider_id}
                      href={getPlatformLink(p.provider_name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition group"
                    >
                      <img
                        src={`https://image.tmdb.org/t/p/w45${p.logo_path}`}
                        alt={p.provider_name}
                        className="w-6 h-6 rounded"
                      />
                      <span className="text-sm group-hover:text-white transition">{p.provider_name}</span>
                    </a>
                  ))}
                  {providers.rent && providers.rent.map((p) => (
                    <a
                      key={p.provider_id}
                      href={getPlatformLink(p.provider_name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition text-gray-400 group"
                    >
                      <img
                        src={`https://image.tmdb.org/t/p/w45${p.logo_path}`}
                        alt={p.provider_name}
                        className="w-6 h-6 rounded"
                      />
                      <span className="text-sm group-hover:text-white transition">{p.provider_name} (kiralık)</span>
                    </a>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mt-2">Platform bilgileri JustWatch tarafından sağlanmaktadır.</p>
              </div>
            )}
          </div>
        </div>

        {showTrailer && trailer && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setShowTrailer(false)}
          >
            <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">{selectedMovie.title} — Fragman</h3>
                <button onClick={() => setShowTrailer(false)} className="text-gray-400 hover:text-white text-2xl transition">
                  ✕
                </button>
              </div>
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                  title="Fragman"
                  className="w-full h-full rounded-2xl"
                  allowFullScreen
                  allow="autoplay"
                />
              </div>
            </div>
          </div>
        )}

        {similarMovies.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-5">Bunları da Beğenebilirsin</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {similarMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                  className="cursor-pointer group"
                >
                  <div className="relative overflow-hidden rounded-xl aspect-[2/3]">
                    {movie.poster_path ? (
                      <img
                        src={`${POSTER_BASE}${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <span className="text-2xl">🎬</span>
                      </div>
                    )}
                    <div className="absolute top-1 right-1 bg-black/80 text-yellow-400 text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      <Star size={8} fill="currentColor" />
                      {movie.vote_average?.toFixed(1)}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2 group-hover:text-white transition">
                    {movie.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">
            Yorumlar
            {reviews.length > 0 && (
              <span className="text-gray-400 text-lg font-normal ml-2">({reviews.length})</span>
            )}
          </h2>

          {token ? (
            !userReview ? (
              <form onSubmit={handleReviewSubmit} className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
                <h3 className="font-semibold mb-4">Yorum Yaz</h3>
                {reviewError && (
                  <p className="text-red-400 text-sm mb-4">{reviewError}</p>
                )}
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">
                    Puanın: <span className="text-red-400 font-bold text-lg">{rating}</span> / 10
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full accent-red-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1 — Berbat</span>
                    <span>10 — Mükemmel</span>
                  </div>
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Filmi nasıl buldunuz?"
                  rows={4}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500 transition resize-none mb-4"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-6 py-2 rounded-xl font-semibold transition"
                >
                  {submitting ? 'Gönderiliyor...' : 'Yorumu Gönder'}
                </button>
              </form>
            ) : (
              <p className="text-gray-400 mb-8 bg-gray-900 rounded-xl p-4 border border-gray-800">
                Bu filme zaten yorum yaptınız.
              </p>
            )
          ) : (
            <p className="text-gray-400 mb-8 bg-gray-900 rounded-xl p-4 border border-gray-800">
              Yorum yapmak için{' '}
              <span onClick={() => navigate('/login')} className="text-red-400 cursor-pointer hover:underline">
                giriş yapın
              </span>.
            </p>
          )}

          {reviews.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Henüz yorum yok. İlk yorumu sen yap!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => {
                const likeCount = review.likes?.length || 0;
                const isLiked = user && review.likes?.includes(user._id);
                return (
                  <div key={review._id} className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center font-bold text-sm">
                          {review.userId.username?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium">{review.userId.username}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString('tr-TR')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-yellow-400 font-bold flex items-center gap-1">
                          <Star size={14} fill="currentColor" />
                          {review.rating}/10
                        </span>
                        {user?._id === review.userId._id && (
                          <button onClick={() => handleDeleteReview(review._id)} className="text-red-400 hover:text-red-300 transition">
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-gray-300 leading-relaxed mb-4">{review.comment}</p>
                    )}
                    <button
                      onClick={() => handleLike(review)}
                      className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg transition ${
                        isLiked
                          ? 'bg-blue-600/20 text-blue-400'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      <ThumbsUp size={14} fill={isLiked ? 'currentColor' : 'none'} />
                      {likeCount > 0 ? likeCount : ''} {isLiked ? 'Beğenildi' : 'Beğen'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
