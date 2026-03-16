// components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiSearch, FiHome, FiMapPin } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { path: '/', label: 'হোম', icon: FiHome },
    { path: '/search', label: 'সার্চ', icon: FiSearch },
    { path: '/locations', label: 'বাজার সমূহ', icon: FiMapPin },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-effect py-2 shadow-xl' : 'bg-gradient-to-r from-primary/95 to-secondary/95 text-white py-4'}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group text-current">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${scrolled ? 'bg-primary text-white' : 'bg-white text-primary'}`}
            >
              <span className="font-bold text-2xl">বি</span>
            </motion.div>
            <span className={`font-bold text-xl md:text-2xl hidden sm:block tracking-wide ${scrolled ? 'text-neutral' : 'text-white'}`}>
              বাজার মনিটর
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 font-medium ${
                    isActive 
                      ? (scrolled ? 'text-primary bg-primary/10 shadow-sm' : 'bg-white text-primary shadow-lg scale-105')
                      : (scrolled ? 'text-neutral/70 hover:text-primary hover:bg-base-200' : 'text-white/80 hover:bg-white/20 hover:text-white')
                  }`}
                >
                  <item.icon className="text-lg" />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className={`absolute bottom-0 left-0 right-0 h-1 rounded-full ${scrolled ? 'bg-primary' : 'bg-white'}`}
                      initial={false}
                    />
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* User Profile / Action Button */}
          <div className="hidden md:block">
             <Link to="/search" className={`btn btn-sm md:btn-md rounded-full px-6 shadow-md transition-all hover:scale-105 ${scrolled ? 'btn-primary text-white' : 'btn-outline border-white text-white hover:bg-white hover:text-primary hover:border-white'}`}>
               পণ্য খুঁজুন
             </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden text-2xl p-2 rounded-lg transition-colors ${scrolled ? 'text-neutral hover:bg-base-200' : 'text-white hover:bg-white/20'}`}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden mt-4"
            >
              <div className={`p-4 rounded-2xl space-y-2 shadow-xl ${scrolled ? 'bg-white border border-base-200' : 'bg-white border border-white/20'}`}>
                {menuItems.map((item) => {
                   const isActive = location.pathname === item.path;
                   return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-medium ${
                        isActive ? 'bg-primary/10 text-primary shadow-sm' : 'text-neutral/70 hover:bg-base-100 hover:text-primary'
                      }`}
                    >
                      <item.icon className="text-xl" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
                <div className="divider my-2"></div>
                <Link to="/search" onClick={() => setIsOpen(false)} className="btn btn-primary w-full shadow-md rounded-xl">
                  পণ্য খুঁজুন
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;