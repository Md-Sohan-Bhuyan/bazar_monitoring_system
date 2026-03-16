// pages/SearchPage.jsx
import React, { useState } from 'react';
import { FaSearch, FaFilter, FaShoppingBasket } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');

  // Sample data
  const allProducts = [
    { id: 1, name: 'চাল (মিনিকেট)', price: 60, location: 'কাওরান বাজার', date: '১৫ জানুয়ারি', shop: '১০ নং দোকান' },
    { id: 2, name: 'চাল (নাজিরশাইল)', price: 85, location: 'মিরপুর-১', date: '১৫ জানুয়ারি', shop: '৫ নং দোকান' },
    { id: 3, name: 'ডাল (মসুর)', price: 120, location: 'শ্যামবাজার', date: '১৪ জানুয়ারি', shop: '১২ নং দোকান' },
    { id: 4, name: 'ডাল (মুগ)', price: 150, location: 'কারওয়ান বাজার', date: '১৪ জানুয়ারি', shop: '৮ নং দোকান' },
    { id: 5, name: 'আলু', price: 35, location: 'মিরপুর-১০', date: '১৫ জানুয়ারি', shop: '১৫ নং দোকান' },
    { id: 6, name: 'পেঁয়াজ', price: 45, location: 'যাত্রাবাড়ী', date: '১৫ জানুয়ারি', shop: '২০ নং দোকান' },
  ];

  const locations = ['কাওরান বাজার', 'মিরপুর-১', 'শ্যামবাজার', 'কারওয়ান বাজার', 'মিরপুর-১০', 'যাত্রাবাড়ী'];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !selectedLocation || product.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Search Header - Premium Gradient Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-indigo-600 p-8 md:p-12 text-center text-white shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary opacity-20 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl mx-auto flex items-center justify-center shadow-lg border border-white/30 rotate-3"
          >
            <FaSearch className="text-4xl text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">পণ্য খুঁজুন</h1>
          <p className="text-white/80 text-lg">সরকারি নির্ধারিত মূল্য দেখুন এবং আপনার নিকটস্থ বাজারের সেরা দামে সাশ্রয়ী বাজার খুঁজুন।</p>
          
          {/* Main Search Bar */}
          <div className="flex flex-col md:flex-row gap-3 mt-8 relative max-w-2xl mx-auto">
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <FaSearch className="text-primary/50 group-focus-within:text-primary transition-colors text-xl" />
              </div>
              <input
                type="text"
                placeholder="পণ্যের নাম লিখুন (যেমন: চাল, ডাল, আলু)..."
                className="w-full pl-14 pr-6 py-4 rounded-full text-neutral bg-white shadow-xl focus:outline-none focus:ring-4 focus:ring-secondary/50 transition-all text-lg placeholder:text-neutral/40"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={`btn ${filterOpen ? 'bg-secondary text-neutral border-none' : 'bg-white/20 text-white border-white/30 hover:bg-white/30'} backdrop-blur-md btn-lg rounded-full px-8 gap-3 shadow-xl transition-all h-auto py-4`}
            >
              <FaFilter /> {filterOpen ? 'ফিল্টার বন্ধ' : 'ফিল্টার'}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Filter Panel - Glassmorphism */}
      <AnimatePresence>
        {filterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            className="overflow-hidden"
          >
            <div className="card glass-effect border-none shadow-xl">
              <div className="card-body">
                <h3 className="font-bold flex items-center gap-2 text-lg text-primary mb-2">
                  <FaMapMarkerAlt /> বাজার নির্বাচন করুন
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setSelectedLocation('')}
                    className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                      !selectedLocation 
                        ? 'bg-primary text-white shadow-md shadow-primary/30 transform scale-105' 
                        : 'bg-base-200 text-neutral hover:bg-base-300 pointer-events-auto'
                    }`}
                  >
                    সব বাজার
                  </button>
                  {locations.map(loc => (
                    <button
                      key={loc}
                      onClick={() => setSelectedLocation(loc)}
                      className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                        selectedLocation === loc 
                          ? 'bg-secondary text-neutral shadow-md shadow-secondary/30 transform scale-105' 
                          : 'bg-white text-neutral border border-base-300 hover:border-primary/30 hover:bg-base-50'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Results Header */}
      <div className="flex items-center gap-3 pb-2 border-b border-base-300">
        <FaShoppingBasket className="text-2xl text-primary" />
        <h2 className="text-2xl font-bold">
          {filteredProducts.length > 0 
             ? <><span className="text-secondary">{filteredProducts.length}</span> টি পণ্য পাওয়া গেছে</>
             : 'কোন পণ্য পাওয়া যায়নি'}
        </h2>
      </div>

      {/* Search Results Grid */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-4 pb-12"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center bg-base-100 rounded-3xl shadow-sm border border-base-200"
            >
              <div className="w-24 h-24 bg-base-200 rounded-full flex items-center justify-center text-4xl mb-6">
                😕
              </div>
              <h3 className="text-2xl font-bold text-neutral mb-2">কোন পণ্য পাওয়া যায়নি</h3>
              <p className="text-neutral/60 max-w-md">
                আপনার অনুসন্ধানের সাথে মিলে এমন কোন পণ্য পাওয়া যায়নি। অনুগ্রহ করে ভিন্ন নামে বা অন্য বাজার নির্বাচন করে আবার চেষ্টা করুন।
              </p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedLocation(''); }}
                className="btn btn-outline btn-primary mt-6 rounded-full px-8"
              >
                অনুসন্ধান পরিষ্কার করুন
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SearchPage;