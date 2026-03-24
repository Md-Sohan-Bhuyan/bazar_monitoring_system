// components/Navbar.jsx
import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiSearch, FiHome, FiMapPin } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'হোম', icon: FiHome },
    { path: '/search', label: 'সার্চ', icon: FiSearch },
    { path: '/locations', label: 'বাজার সমূহ', icon: FiMapPin },
  ];

  return (
    <>
      {/* Top Govt Bar */}
      <div className="bg-primary text-white py-1">
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center text-xs sm:text-sm">
          <span>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">মন্ত্রণালয়</a>
            <a href="#" className="hover:underline">অধিদপ্তর</a>
          </div>
        </div>
      </div>
      
      {/* Main Navbar */}
      <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group text-neutral">
              <div className="w-12 h-12 rounded bg-primary text-white flex items-center justify-center shadow-sm">
                <span className="font-bold text-2xl">বি</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl md:text-2xl text-primary tracking-tight">বাজার মনিটর</span>
                <span className="text-xs text-slate-500 font-medium hidden sm:block">নিত্য প্রয়োজনীয় পণ্যের মূল্য তদারকি</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-1">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`relative flex items-center space-x-2 px-5 py-2.5 rounded-md transition-colors font-medium ${
                      isActive 
                        ? 'text-primary bg-slate-50'
                        : 'text-slate-600 hover:text-primary hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="text-lg" />
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
                        initial={false}
                      />
                    )}
                  </NavLink>
                );
              })}
            </div>

            {/* Action Button */}
            <div className="hidden md:block">
               <Link to="/search" className="btn btn-primary rounded-md px-6 hover-lift text-white border-none shadow-sm">
                 মূল্য যাচাই করুন
               </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-2xl p-2 rounded-md text-slate-600 hover:bg-slate-100 transition-colors"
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
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden bg-white border-t border-slate-100"
              >
                <div className="py-4 space-y-1">
                  {menuItems.map((item) => {
                     const isActive = location.pathname === item.path;
                     return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors font-medium mx-2 ${
                          isActive ? 'bg-slate-50 text-primary border-l-4 border-secondary' : 'text-slate-600 hover:bg-slate-50 hover:text-primary border-l-4 border-transparent'
                        }`}
                      >
                        <item.icon className="text-xl" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                  <div className="px-4 pt-4">
                    <Link to="/search" onClick={() => setIsOpen(false)} className="btn btn-primary w-full rounded-md text-white border-none shadow-sm">
                      মূল্য যাচাই করুন
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  );
};

export default Navbar;