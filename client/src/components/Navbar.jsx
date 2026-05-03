import { Link, useNavigate } from 'react-router-dom';
import { Clapperboard, Compass, BookMarked, LogOut, LogIn, UserPlus } from 'lucide-react';
import useAuthStore from '../store/authStore';

function Navbar() {
  const { user, token, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-black/60 backdrop-blur-md border-b border-white/5 px-6 py-4 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Clapperboard size={26} className="text-red-500 group-hover:text-red-400 transition" />
          <span className="text-xl font-black tracking-tight text-white group-hover:text-red-400 transition">
            Cine<span className="text-red-500">Match</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-gray-400 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition text-sm"
          >
            <Compass size={15} />
            Keşfet
          </Link>

          {token ? (
            <>
              <Link
                to="/watchlist"
                className="flex items-center gap-1.5 text-gray-400 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition text-sm"
              >
                <BookMarked size={15} />
                Listem
              </Link>
              <Link
                to="/profile"
                className="flex items-center gap-2 text-gray-400 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition text-sm"
              >
                <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {user?.username?.[0]?.toUpperCase()}
                </div>
                {user?.username}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-gray-500 hover:text-red-400 px-3 py-2 rounded-lg hover:bg-white/5 transition text-sm"
              >
                <LogOut size={15} />
                Çıkış
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1.5 text-gray-400 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition text-sm"
              >
                <LogIn size={15} />
                Giriş
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition text-sm font-medium ml-1"
              >
                <UserPlus size={15} />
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