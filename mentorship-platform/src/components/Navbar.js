import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl hover:text-gray-200 transition">
            <span className="text-2xl">🎓</span>
            <span>MentorHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-200">Welcome, {user?.fullName || user?.email}</span>
                {user?.role === 'admin' && (
                  <Link to="/admin/dashboard" className="hover:text-gray-200 transition">
                    Dashboard
                  </Link>
                )}
                {user?.role === 'mentee' && (
                  <>
                    <Link to="/mentee/dashboard" className="hover:text-gray-200 transition">
                      Dashboard
                    </Link>
                    <Link to="/mentors" className="hover:text-gray-200 transition">
                      Find Mentors
                    </Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-danger hover:bg-red-600 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-gray-200 transition">
                  Login
                </Link>
                <Link to="/register" className="bg-secondary hover:bg-blue-900 px-4 py-2 rounded transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {isAuthenticated ? (
              <>
                <div className="px-2 py-2 text-sm text-gray-200">Welcome, {user?.fullName || user?.email}</div>
                {user?.role === 'admin' && (
                  <Link to="/admin/dashboard" className="block px-2 py-2 hover:bg-secondary rounded">
                    Dashboard
                  </Link>
                )}
                {user?.role === 'mentee' && (
                  <>
                    <Link to="/mentee/dashboard" className="block px-2 py-2 hover:bg-secondary rounded">
                      Dashboard
                    </Link>
                    <Link to="/mentors" className="block px-2 py-2 hover:bg-secondary rounded">
                      Find Mentors
                    </Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-2 py-2 bg-danger hover:bg-red-600 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-2 py-2 hover:bg-secondary rounded">
                  Login
                </Link>
                <Link to="/register" className="block px-2 py-2 hover:bg-secondary rounded">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
