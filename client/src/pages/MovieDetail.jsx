import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useMovieStore from '../store/movieStore';
import useAuthStore from '../store/authStore';
import api from '../services/api';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedMovie, providers, isLoading, fetchMovieDetail, fetchProviders } = useMovieStore();
  const { token, user } = useAuthStore();

  const [reviews, setReviews] = useState([]);
  const [watchlistStatus, setWatchlistStatus] = useState(null);
  const [rating, setRating] = useState(8);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    fetchMovieDetail(id);
    fetchProviders(id);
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

  if (isLoading || !selectedMovie) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const userReview = reviews.find((r) => r.userId._id === user?._id);

  return (
    <div>
      {/* Backdrop */}
      {selectedMovie.backdrop_path && (
        <div className="relative h-72 overflow-hidden">
          <img
            src={`${BACKDROP_BASE}${selectedMovie.backdrop_path}`}
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent" />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-400 hover:text-white mb-6 flex items-center gap-2 transition"
        >
          ← Geri
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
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
          </div>

          {/* Detaylar */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{selectedMovie.title}</h1>
            {selectedMovie.tagline && (
              <p className="text-gray-400 italic mb-4">"{selectedMovie.tagline}"</p>
            )}

            {/* Meta bilgiler */}
            <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
              <span>📅 {selectedMovie.release_date?.split('-')[0]}</span>
              <span>⏱ {selectedMovie.runtime} dk</span>
              <span className="text-yellow-400 font-bold">
                ⭐ {selectedMovie.vote_average?.toFixed(1)}
              </span>
              <span>🗳 {selectedMovie.vote_count?.toLocaleString()} oy</span>
            </div>

            {/* Türler */}
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedMovie.genres?.map((g) => (
                <span key={g.id} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                  {g.name}
                </span>
              ))}
            </div>

            {/* Özet */}
            <p className="text-gray-300 leading-relaxed mb-6">{selectedMovie.overview}</p>

            {/* Oyuncu kadrosu */}
            {selectedMovie.credits?.cast?.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-2">Oyuncular</h3>
                <p className="text-gray-300 text-sm">
                  {selectedMovie.credits.cast.slice(0, 5).map((c) => c.name).join(', ')}
                </p>
              </div>
            )}

            {/* Watchlist butonları */}
            {token && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-2">Listem</h3>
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
                      {status === 'izleyeceğim' ? '🔖 İzleyeceğim' :
                       status === 'izliyorum' ? '▶️ İzliyorum' : '✅ İzledim'}
                    </button>
                  ))}
                  {watchlistStatus && (
                    <button
                      onClick={handleRemoveWatchlist}
                      className="px-4 py-2 rounded-lg text-sm bg-gray-800 text-red-400 hover:bg-gray-700 transition"
                    >
                      Listeden Çıkar
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Streaming platformları */}
            {providers && (providers.flatrate || providers.rent) && (
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-2">Türkiye'de İzle</h3>
                <div className="flex flex-wrap gap-2">
                  {providers.flatrate?.map((p) => (
                    <div key={p.provider_id} className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg">
                      <img
                        src={`https://image.tmdb.org/t/p/w45${p.logo_path}`}
                        alt={p.provider_name}
                        className="w-6 h-6 rounded"
                      />
                      <span className="text-sm">{p.provider_name}</span>
                    </div>
                  ))}
                  {providers.rent?.map((p) => (
                    <div key={p.provider_id} className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg text-gray-400">
                      <img
                        src={`https://image.tmdb.org/t/p/w45${p.logo_path}`}
                        alt={p.provider_name}
                        className="w-6 h-6 rounded"
                      />
                      <span className="text-sm">{p.provider_name} (kiralık)</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Yorumlar */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Yorumlar</h2>

          {/* Yorum formu */}
          {token ? (
            !userReview ? (
              <form onSubmit={handleReviewSubmit} className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
                <h3 className="font-semibold mb-4">Yorum Yaz</h3>
                {reviewError && (
                  <p className="text-red-400 text-sm mb-4">{reviewError}</p>
                )}
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">
                    Puanın: <span className="text-red-400 font-bold">{rating}</span> / 10
                  </label>
                  <input
                    type="range" min="1" max="10" value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full accent-red-500"
                  />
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
              <span
                onClick={() => navigate('/login')}
                className="text-red-400 cursor-pointer hover:underline"
              >
                giriş yapın
              </span>.
            </p>
          )}

          {/* Yorum listesi */}
          {reviews.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Henüz yorum yok. İlk yorumu sen yap!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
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
                      <span className="text-yellow-400 font-bold">⭐ {review.rating}/10</span>
                      {user?._id === review.userId._id && (
                        <button
                          onClick={() => handleDeleteReview(review._id)}
                          className="text-red-400 hover:text-red-300 text-sm transition"
                        >
                          Sil
                        </button>
                      )}
                    </div>
                  </div>
                  {review.comment && (
                    <p className="text-gray-300 leading-relaxed">{review.comment}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;