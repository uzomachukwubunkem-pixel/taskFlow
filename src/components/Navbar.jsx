import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-stone-50 shadow-sm border-b border-stone-200">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-semibold text-blue-700 hover:text-blue-800 transition-colors">
          TaskFlow
        </Link>

        <div className="flex gap-6">
          <Link to="/" className="text-stone-700 hover:text-amber-600 transition-colors">
            Home
          </Link>
          {user && (
            <>
              <Link to="/dashboard" className="text-stone-700 hover:text-amber-600 transition-colors">
                Dashboard
              </Link>
              <Link to="/projects" className="text-stone-700 hover:text-amber-600 transition-colors">
                Projects
              </Link>
              <Link to="/tasks" className="text-stone-700 hover:text-amber-600 transition-colors">
                Tasks
              </Link>
              <Link to="/calendar" className="text-stone-700 hover:text-amber-600 transition-colors">
                Calendar
              </Link>
            </>
          )}
        </div>

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <span className="text-stone-600 text-sm">{user.email}</span>
              <button
                onClick={logout}
                className="text-stone-600 hover:text-amber-600 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-stone-600 hover:text-amber-600 transition-colors">
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;