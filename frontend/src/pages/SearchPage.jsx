// pages/SearchPage.jsx
import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaShoppingBasket, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const locations = ['কাওরান বাজার', 'মিরপুর-১', 'শ্যামবাজার', 'কারওয়ান বাজার', 'মিরপুর-১০', 'যাত্রাবাড়ী আড়ৎ'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        let url = `${API_URL}/products?`;
        if (searchTerm) url += `search=${searchTerm}&`;
        if (selectedLocation) url += `location=${selectedLocation}`;
        
        const res = await fetch(url);
        if (res.ok) {
           const data = await res.json();
           setProducts(data);
        }
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    
    // Add a small debounce for search
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, selectedLocation]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Search Header - Official Banner */}
      <div className="bg-white border text-center border-slate-200 rounded-lg shadow-sm overflow-hidden mt-6">
        <div className="bg-primary px-8 py-6 text-white text-left flex flex-col md:flex-row justify-between items-center">
           <div>
             <h1 className="text-3xl font-bold tracking-tight mb-2">পণ্য অনুসন্ধান</h1>
             <p className="text-primary-content/80">সরকারি নির্ধারিত মূল্য ও আপনার নিকটস্থ বাজারের শ্রেষ্ঠ দাম যাচাই করুন</p>
           </div>
           <FaSearch className="text-6xl text-white/20 hidden md:block" />
        </div>
        
        <div className="p-6 md:p-8 bg-slate-50 border-t border-slate-200 text-left">
          {/* Main Search Bar */}
          <div className="flex flex-col md:flex-row gap-4 relative max-w-4xl">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaSearch className="text-slate-400 text-lg" />
              </div>
              <input
                type="text"
                placeholder="পণ্যের নাম লিখুন (যেমন: চাল, ডাল, আলু)..."
                className="w-full pl-12 pr-4 py-3.5 rounded-md border border-slate-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base text-slate-700"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  <FaTimes />
                </button>
              )}
            </div>
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={`btn px-6 gap-2 rounded-md ${filterOpen ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400'} shadow-sm text-base h-auto py-3.5 whitespace-nowrap`}
            >
              <FaFilter /> {filterOpen ? 'ফিল্টার বন্ধ' : 'অতিরিক্ত ফিল্টার'}
            </button>
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {filterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="official-card p-6 border-l-4 border-l-primary">
              <h3 className="font-bold flex items-center gap-2 text-base text-slate-700 mb-4 pb-2 border-b border-slate-100">
                <FaMapMarkerAlt className="text-primary" /> বাজার নির্বাচন করুন
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedLocation('')}
                  className={`px-4 py-2 rounded border text-sm font-medium transition-colors ${
                    !selectedLocation 
                      ? 'bg-primary border-primary text-white shadow-sm' 
                      : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  সব বাজার
                </button>
                {locations.map(loc => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={`px-4 py-2 rounded border text-sm font-medium transition-colors ${
                      selectedLocation === loc 
                        ? 'bg-slate-800 border-slate-800 text-white shadow-sm' 
                        : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Results Header */}
      <div className="flex items-center justify-between py-2 border-b-2 border-slate-200 mt-8 mb-6">
        <h2 className="text-xl inline-flex items-center gap-2 font-bold text-slate-800">
          <FaShoppingBasket className="text-primary" />
          {products.length > 0 
             ? <>অনুসন্ধানের ফলাফল: <span className="text-primary">{products.length}</span> টি পণ্য</>
             : 'কোন পণ্য পাওয়া যায়নি'}
        </h2>
        {selectedLocation && (
          <span className="text-sm bg-slate-100 px-3 py-1 border border-slate-200 rounded text-slate-600">
            ফিল্টার: {selectedLocation}
          </span>
        )}
      </div>

      {/* Search Results Grid */}
      <div className="min-h-[400px]">
        {loading ? (
          <div className="flex justify-center items-center py-20">
             <div className="w-12 h-12 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white border border-slate-200 rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-3xl mb-4">
              <FaSearch className="text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">কোন পণ্য পাওয়া যায়নি</h3>
            <p className="text-slate-500 max-w-md">
              আপনার অনুসন্ধানের সাথে মিলে এমন কোন পণ্য সিস্টেমে নেই। অনুগ্রহ করে ভিন্ন নামে বা অন্য বাজার নির্বাচন করে আবার চেষ্টা করুন।
            </p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedLocation(''); }}
              className="btn btn-primary mt-6 rounded px-6"
            >
              অনুসন্ধান পরিষ্কার করুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;