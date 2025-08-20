import { Link } from 'react-router-dom';
import { useAuth } from '../context/auth/useAuth';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold hover:text-blue-400">
          🎟️ Bioskop repertoar
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/cart" className="hover:text-blue-400">Korpa</Link>
          
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <Link to="/profile" className="hover:text-blue-400">
                <span className="text-sm text-gray-300">
                  Zdravo, {user?.firstName}!
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition"
              >
                Odjavi se
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link 
                to="/login" 
                className="text-sm bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition"
              >
                Prijavi se
              </Link>
              <Link 
                to="/register" 
                className="text-sm bg-green-600 hover:bg-green-700 px-3 py-1 rounded transition"
              >
                Registruj se
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;