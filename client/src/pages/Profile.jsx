import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import api from '../services/api';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

function Profile() {
  const { user, logout } = useAuthStore();
  const [reviews, setReviews] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reviewsRes, watchlistRes] = await Promise.all([
        api.get('/reviews/user/me').catch(() => ({ data: [] })),
        api.get('/watchlist'),
      ]);
      setReviews(reviewsRes.data);
      setWatchlist(watchlistRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await api.delete(`/reviews/${reviewId}`);
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const watched = watchlist.filter((i) => i.status === 'izledim').length;
  const watching = watchlist.filter((i) => i.status === 'izliyorum').length;
  const toWatch = watchlist.filter((i) => i.status === 'izleyeceğim').length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Profil başlığı */}
      <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-2xl font-bold">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user?.username}</h1>
            <p className="text-gray-400">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="bg-gray-800 hover:bg-gray-700 px-5 py-2 rounded-xl text-sm transition"
        >
          Çıkış Yap
        </button>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Toplam Film', value: watchlist.length, icon: '🎬' },
          { label: 'İzledim', value: watched, icon: '✅' },
          { label: 'İzliyorum', value: watching, icon: '▶️' },
          { label: 'İzleyeceğim', value: toWatch, icon: '🔖' },
        ].map((stat) => (
          <div key={stat.label} className="bg-gray-900 rounded-2xl p-5 border border-gray-800 text-center">
            <p className="text-3xl mb-1">{stat.icon}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Son eklenen filmler */}
      {watchlist.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4">Son Eklenen Filmler</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3">
            {watchlist.slice(0, 7).map((item) => (
              <div
                key={item._id}
                onClick={() => navigate(`/movie/${item.tmdbId}`)}
                className="cursor-pointer group"
              >
                {item.moviePoster ? (
                  <img
                    src={`${POSTER_BASE}${item.moviePoster}`}
                    alt={item.movieTitle}
                    className="w-full aspect-[2/3] object-cover rounded-xl group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-gray-800 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🎬</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Yorumlar — şimdilik boş göster, ileride kullanıcıya özel endpoint eklenebilir */}
      <div>
        <h2 className="text-xl font-bold mb-4">Yorumlarım</h2>
        {reviews.length === 0 ? (
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 text-center text-gray-500">
            <p className="text-4xl mb-3">💬</p>
            <p>Henüz yorum yapmadınız.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review._id} className="bg-gray-900 rounded-2xl p-5 border border-gray-800 flex justify-between items-start">
                <div>
                  <p className="font-medium mb-1">{review.movieTitle}</p>
                  <p className="text-yellow-400 text-sm mb-2">⭐ {review.rating}/10</p>
                  {review.comment && <p className="text-gray-400 text-sm">{review.comment}</p>}
                </div>
                <button
                  onClick={() => handleDeleteReview(review._id)}
                  className="text-red-400 hover:text-red-300 text-sm transition ml-4"
                >
                  Sil
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;