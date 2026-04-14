import React, { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { FiHome, FiHeart, FiClock, FiLogOut, FiBarChart2, FiCpu, FiMenu, FiX } from 'react-icons/fi';
import Logo from '../Resources/logo3.png';

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const user = sessionStorage.getItem('userEmail');

  const handleLogout = () => {
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userFirstName');
    sessionStorage.removeItem('userSurname');
  };

  const navLinks = [
    { name: 'Home', path: '/home', icon: <FiHome /> },
    { name: 'Dashboard', path: '/dashboard', icon: <FiBarChart2 /> },
    { name: 'AI Assistant', path: '/ai-assistant', icon: <FiCpu /> },
    { name: 'Watchlist', path: '/watchlist', icon: <FiHeart /> },
    { name: 'History', path: '/savedfiles', icon: <FiClock /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <RouterLink to={user ? "/home" : "/"} className="flex items-center gap-3">
             <img src={Logo} alt="Logo" className="w-10 h-10 object-contain brightness-0 invert" />
             <span className="text-xl font-bold font-outfit tracking-tight text-white hidden sm:block">
               Review<span className="text-sky-400">Lens</span>
             </span>
          </RouterLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {user && navLinks.map((link) => (
              <RouterLink
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-all flex items-center gap-2 ${
                  location.pathname === link.path ? 'text-sky-400' : 'text-white/60 hover:text-white'
                }`}
              >
                {link.name}
              </RouterLink>
            ))}
          </div>

          {/* Auth Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <RouterLink
                to="/"
                onClick={handleLogout}
                className="flex items-center gap-2 px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-bold rounded-xl transition-all border border-white/5"
              >
                <FiLogOut className="text-sky-400" />
                Logout
              </RouterLink>
            ) : (
              <>
                <RouterLink to="/login" className="text-sm font-bold text-white/60 hover:text-white transition-all">
                  Login
                </RouterLink>
                <RouterLink to="/signup" className="px-6 py-2.5 bg-sky-500 hover:bg-sky-400 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-sky-500/20">
                  Sign Up
                </RouterLink>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white/80 hover:text-white">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-b border-white/5 bg-black/95 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <RouterLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-white/80 font-medium hover:text-sky-400"
              >
                {link.name}
              </RouterLink>
            ))}
            <RouterLink to="/" onClick={handleLogout} className="block px-3 py-4 text-rose-400 font-bold">
              Logout
            </RouterLink>
          </div>
        </div>
      )}
    </nav>
  );
}

