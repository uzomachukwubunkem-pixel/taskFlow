import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-stone-50 shadow-sm border-b border-stone-200">
      <div className="container mx-auto px-4">
        {/* Main row: logo, desktop nav, auth buttons, and mobile hamburger */}
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-semibold text-blue-700 hover:text-blue-800 transition-colors"
          >
            TaskFlow
          </Link>

          {/* Desktop Navigation (hidden on mobile) */}
          <div className="hidden md:flex gap-6">
            <Link
              to="/"
              className="text-stone-700 hover:text-amber-600 transition-colors"
            >
              Home
            </Link>
            {user && (
              <>
                <Link
                  to="/dashboard"
                  className="text-stone-700 hover:text-amber-600 transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  to="/projects"
                  className="text-stone-700 hover:text-amber-600 transition-colors"
                >
                  Projects
                </Link>
                <Link
                  to="/tasks"
                  className="text-stone-700 hover:text-amber-600 transition-colors"
                >
                  Tasks
                </Link>
                <Link
                  to="/calendar"
                  className="text-stone-700 hover:text-amber-600 transition-colors"
                >
                  Calendar
                </Link>
              </>
            )}
          </div>

          {/* Desktop Auth Buttons (hidden on mobile) */}
          <div className="hidden md:flex gap-4 items-center">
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
                <Link
                  to="/login"
                  className="text-stone-600 hover:text-amber-600 transition-colors"
                >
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

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-stone-700 hover:text-amber-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu (collapsible) */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-200 space-y-3">
            {/* Mobile Navigation Links */}
            <Link
              to="/"
              onClick={closeMenu}
              className="block text-stone-700 hover:text-amber-600 transition-colors py-2"
            >
              Home
            </Link>
            {user && (
              <>
                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="block text-stone-700 hover:text-amber-600 transition-colors py-2"
                >
                  Dashboard
                </Link>
                <Link
                  to="/projects"
                  onClick={closeMenu}
                  className="block text-stone-700 hover:text-amber-600 transition-colors py-2"
                >
                  Projects
                </Link>
                <Link
                  to="/tasks"
                  onClick={closeMenu}
                  className="block text-stone-700 hover:text-amber-600 transition-colors py-2"
                >
                  Tasks
                </Link>
                <Link
                  to="/calendar"
                  onClick={closeMenu}
                  className="block text-stone-700 hover:text-amber-600 transition-colors py-2"
                >
                  Calendar
                </Link>
              </>
            )}

            {/* Mobile Auth Section */}
            <div className="pt-2 border-t border-stone-200">
              {user ? (
                <>
                  <div className="text-stone-600 text-sm py-2">
                    {user.email}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                    className="block w-full text-left text-stone-600 hover:text-amber-600 transition-colors py-2"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block text-stone-600 hover:text-amber-600 transition-colors py-2"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="block bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors text-center"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
