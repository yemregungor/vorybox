import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

function Navbar() {
  const { user, token, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-red-500">
          🎬 CineMatch
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-300 hover:text-white transition">
            Keşfet
          </Link>

          {token ? (
            <>
              <Link to="/watchlist" className="text-gray-300 hover:text-white transition">
                Listem
              </Link>
              <Link to="/profile" className="text-gray-300 hover:text-white transition">
                {user?.username || 'Profil'}
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition text-sm"
              >
                Çıkış
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-white transition">
                Giriş
              </Link>
              <Link
                to="/register"
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition text-sm"
              >
                Kayıt Ol
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;