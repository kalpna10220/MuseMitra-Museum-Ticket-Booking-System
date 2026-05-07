import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const navLink = (to, label) => (
    <Link
      to={to}
      onClick={() => setMobileOpen(false)}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive(to)
          ? 'bg-[#C9B59C]/20 text-[#6B4C2A]'
          : 'text-[#6B5D4F] hover:text-[#6B4C2A] hover:bg-[#D9CFC7]/30'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-[#EFE9E3]/80 backdrop-blur-xl border-b border-[#D9CFC7] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-2xl">🏛️</span>
            <span className="text-xl font-bold bg-gradient-to-r from-[#8B6F47] to-[#C9B59C] bg-clip-text text-transparent">
              MuseMitra
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLink('/', 'Home')}
            {navLink('/museums', 'Museums')}
            {user && navLink('/bookings', 'My Bookings')}
            {isAdmin && navLink('/admin', 'Admin Panel')}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <>
                <span className="text-sm text-[#6B5D4F]">
                  Hi, <span className="text-[#6B4C2A] font-medium">{user.name}</span>
                  {isAdmin && (
                    <span className="ml-1 text-[10px] bg-[#C9B59C]/20 text-[#6B4C2A] px-1.5 py-0.5 rounded-full font-semibold">
                      ADMIN
                    </span>
                  )}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-[#6B5D4F] hover:text-[#2D2417] bg-[#D9CFC7]/30 hover:bg-[#D9CFC7]/50 rounded-lg transition-all duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-[#6B5D4F] hover:text-[#2D2417] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-[#C9B59C] to-[#B09A7E] text-white rounded-lg hover:from-[#B09A7E] hover:to-[#9A8268] transition-all duration-200 shadow-lg shadow-[#C9B59C]/20"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-[#6B5D4F] hover:text-[#2D2417]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D9CFC7] bg-[#EFE9E3]/95 backdrop-blur-xl">
          <div className="px-4 py-3 space-y-1">
            {navLink('/', 'Home')}
            {navLink('/museums', 'Museums')}
            {user && navLink('/bookings', 'My Bookings')}
            {isAdmin && navLink('/admin', 'Admin Panel')}
            <div className="border-t border-[#D9CFC7] pt-3 mt-3">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-sm text-[#6B5D4F] hover:text-[#2D2417]"
                >
                  Logout ({user.name})
                </button>
              ) : (
                <div className="space-y-1">
                  {navLink('/login', 'Login')}
                  {navLink('/register', 'Sign Up')}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
