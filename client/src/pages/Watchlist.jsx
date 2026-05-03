import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

const STATUS_LABELS = {
  'izleyeceğim': '🔖 İzleyeceğim',
  'izliyorum': '▶️ İzliyorum',
  'izledim': '✅ İzledim',
};

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('hepsi');
  const navigate = useNavigate();

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    try {
      const { data } = await api.get('/watchlist');
      setWatchlist(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (tmdbId, status) => {
    try {
      await api.put(`/watchlist/${tmdbId}`, { status });
      setWatchlist((prev) =>
        prev.map((item) => item.tmdbId === tmdbId ? { ...item, status } : item)
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (tmdbId) => {
    try {
      await api.delete(`/watchlist/${tmdbId}`);
      setWatchlist((prev) => prev.filter((item) => item.tmdbId !== tmdbId));
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = filter === 'hepsi'
    ? watchlist
    : watchlist.filter((item) => item.status === filter);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">İzleme Listem</h1>

      {/* Filtreler */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {['hepsi', 'izleyeceğim', 'izliyorum', 'izledim'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition ${
              filter === s
                ? 'bg-red-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {s === 'hepsi' ? '🎬 Hepsi' : STATUS_LABELS[s]}
            <span className="ml-2 text-xs opacity-70">
              ({s === 'hepsi' ? watchlist.length : watchlist.filter(i => i.status === s).length})
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-5xl mb-4">🎬</p>
          <p className="text-lg">Bu listede henüz film yok.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((item) => (
            <div key={item._id} className="group">
              <div
                className="relative overflow-hidden rounded-xl cursor-pointer"
                onClick={() => navigate(`/movie/${item.tmdbId}`)}
              >
                {item.moviePoster ? (
                  <img
                    src={`${POSTER_BASE}${item.moviePoster}`}
                    alt={item.movieTitle}
                    className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-gray-800 flex items-center justify-center rounded-xl">
                    <span className="text-4xl">🎬</span>
                  </div>
                )}
                <div className="absolute top-2 left-2 bg-black/80 text-xs px-2 py-1 rounded-lg">
                  {STATUS_LABELS[item.status]}
                </div>
              </div>

              <div className="mt-2 px-1">
                <p className="font-medium text-sm line-clamp-1 mb-2">{item.movieTitle}</p>

                {/* Durum değiştir */}
                <select
                  value={item.status}
                  onChange={(e) => handleStatusChange(item.tmdbId, e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-red-500 transition mb-1"
                >
                  <option value="izleyeceğim">🔖 İzleyeceğim</option>
                  <option value="izliyorum">▶️ İzliyorum</option>
                  <option value="izledim">✅ İzledim</option>
                </select>

                <button
                  onClick={() => handleRemove(item.tmdbId)}
                  className="w-full text-xs text-red-400 hover:text-red-300 transition py-1"
                >
                  Listeden Çıkar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;