// pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaStore, FaChartLine, FaMapMarkerAlt, FaSearch, FaBell, FaShieldAlt } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  const [statsData, setStatsData] = useState({
    totalProducts: '০',
    totalMarkets: '০',
    todayUpdates: '০',
    districtsCovered: '০'
  });

  // Fetch real data from Backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const [productsRes, statsRes] = await Promise.all([
          fetch(`${API_URL}/products?limit=6`),
          fetch(`${API_URL}/stats`)
        ]);
        
        if (productsRes.ok) {
          const productsData = await productsRes.json();
          setProducts(productsData.slice(0, 6)); // Ensure only latest 6
        }
        
        if (statsRes.ok) {
          const statsJson = await statsRes.json();
          // Convert to Bengali numerals format if needed, simplistic approach:
          setStatsData({
            totalProducts: statsJson.totalProducts.toString(),
            totalMarkets: statsJson.totalMarkets.toString(),
            todayUpdates: statsJson.todayUpdates.toString(),
            districtsCovered: statsJson.districtsCovered.toString()
          });
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { icon: FaShoppingCart, label: 'মোট পণ্য', value: `${statsData.totalProducts}টি`, color: 'text-primary' },
    { icon: FaStore, label: 'মোট বাজার', value: `${statsData.totalMarkets}টি`, color: 'text-amber-500' },
    { icon: FaChartLine, label: 'আজকের আপডেট', value: `${statsData.todayUpdates}টি`, color: 'text-rose-500' },
    { icon: FaMapMarkerAlt, label: 'জেলা কভারেজ', value: `${statsData.districtsCovered}টি`, color: 'text-indigo-500' },
  ];

  const breakingNews = [
    'বাংলাদেশ সরকার কর্তৃক চালের দাম স্থিতিশীল রাখার নির্দেশিকা জারি',
    'ডিমের বাজারে সিন্ডিকেটের বিরুদ্ধে অভিযান পরিচালিত, দাম ৫ টাকা কমেছে',
    'কাওরান বাজারে নতুন সবজির সরবরাহ বৃদ্ধি পেয়েছে',
    'নিত্য প্রয়োজনীয় দ্রব্যের বাজার নিয়ন্ত্রণে ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরের বিশেষ ড্রাইভ',
  ];

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center space-y-4">
        <div className="w-16 h-16 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
        <p className="text-lg font-medium text-slate-500">তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-12">
      {/* Real-time Breaking News Ticker */}
      <div className="bg-white border-b-2 border-slate-200 flex items-center shadow-sm -mt-6 lg:-mt-12 mx-[-1rem] lg:mx-[-2rem] px-4 lg:px-8 mb-6">
        <div className="bg-secondary text-white px-4 py-2 font-bold whitespace-nowrapflex-shrink-0 flex items-center space-x-2 rounded-r-none h-full relative z-10 w-fit">
          <FaBell className="animate-pulse" />
          <span>তাজা খবর</span>
        </div>
        <div className="overflow-hidden flex-1 relative bg-slate-50 py-2">
          {/* Simple CSS animation for ticker */}
          <div className="flex animate-[marquee_25s_linear_infinite] px-4">
            <div className="flex space-x-12 whitespace-nowrap text-slate-700 text-sm font-medium">
              {breakingNews.map((news, index) => (
                <span key={index} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  <span>{news}</span>
                </span>
              ))}
            </div>
            {/* Duplicated for seamless loop */}
            <div className="flex space-x-12 whitespace-nowrap text-slate-700 text-sm font-medium ml-12">
              {breakingNews.map((news, index) => (
                <span key={`dup-${index}`} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  <span>{news}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        }
      `}} />

      {/* Hero Section - bangladesh.gov.bd Style */}
      <div className="bg-primary relative overflow-hidden text-white rounded-t-xl border-b-4 border-error shadow-md">
        {/* Subtle patterned background */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="relative z-10 px-4 py-16 md:py-24 text-center max-w-4xl mx-auto">
          {/* Using the official generated logo emblem */}
          <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-primary/20 p-2 overflow-hidden">
            <img src="/logo.png" alt="Official Government Emblem" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 drop-shadow-md">বাজার মনিটরিং সিস্টেম</h1>
          <p className="text-lg md:text-xl text-white/90 font-medium mb-12 drop-shadow">নিত্যপ্রয়োজনীয় দ্রব্যের সঠিক ও ন্যায্য মূল্য নিশ্চিতকরণে গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</p>
          
          {/* Big Centered Search Bar */}
          <div className="max-w-3xl mx-auto flex shadow-2xl rounded-lg overflow-hidden border-2 border-white/20 focus-within:border-white transition-colors bg-white">
            <input 
              type="text" 
              placeholder="পণ্যের নাম, বাজার, বা লোকালয় লিখে খুঁজুন..." 
              className="flex-grow px-4 md:px-6 py-4 text-slate-800 focus:outline-none text-base md:text-lg w-full"
            />
            <Link to="/search" className="bg-error hover:bg-red-600 transition-colors px-6 md:px-10 py-4 flex items-center justify-center font-bold text-base md:text-lg whitespace-nowrap shadow-inner">
              <FaSearch className="mr-2" /> খুঁজুন
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Services Grid - Standard National Portal Feature */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 lg:-mt-8 px-4 lg:px-8 relative z-20">
        <Link to="/search" className="bg-white hover:bg-slate-50 border-t-4 border-t-primary p-6 flex flex-col items-center justify-center text-center shadow-lg group transition-all rounded-b">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
            <FaSearch className="text-2xl text-primary group-hover:text-white" />
          </div>
          <span className="font-bold text-slate-700">মূল্য যাচাই</span>
        </Link>
        
        <Link to="/locations" className="bg-white hover:bg-slate-50 border-t-4 border-t-secondary p-6 flex flex-col items-center justify-center text-center shadow-lg group transition-all rounded-b">
          <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-all shadow-sm">
            <FaMapMarkerAlt className="text-2xl text-secondary group-hover:text-white" />
          </div>
          <span className="font-bold text-slate-700">বাজার সমূহ</span>
        </Link>
        
        <Link to="/department" className="bg-white hover:bg-slate-50 border-t-4 border-t-error p-6 flex flex-col items-center justify-center text-center shadow-lg group transition-all rounded-b">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-error group-hover:text-white transition-all shadow-sm">
            <FaShieldAlt className="text-2xl text-error group-hover:text-white" />
          </div>
          <span className="font-bold text-slate-700">অভিযোগ করুন</span>
        </Link>
        
        <Link to="/ministry" className="bg-white hover:bg-slate-50 border-t-4 border-t-amber-500 p-6 flex flex-col items-center justify-center text-center shadow-lg group transition-all rounded-b">
          <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-white transition-all shadow-sm">
            <FaStore className="text-2xl text-amber-500 group-hover:text-white" />
          </div>
          <span className="font-bold text-slate-700">বাণিজ্য মন্ত্রণালয়</span>
        </Link>
      </div>

      {/* Stats Section */}
      <div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="official-card p-6 flex flex-col justify-between hover-lift"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg bg-slate-50 border border-slate-100 ${stat.color}`}>
                  <stat.icon className="text-2xl" />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-neutral tracking-tight">{stat.value}</h3>
                <p className="text-slate-500 font-medium text-sm mt-1">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Latest Products - Grid Layout */}
      <div className="py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-neutral">সর্বশেষ আপডেটকৃত পণ্য</h2>
            <p className="text-sm text-slate-500 mt-1">জাতীয় ভোক্তা অধিকার কর্তৃক যাচাইকৃত মূল্য তালিকা</p>
          </div>
          <Link to="/search" className="btn btn-sm btn-outline text-primary border-primary hover:bg-primary hover:text-white hover:border-primary mt-4 sm:mt-0 font-medium px-4">
            সকল পণ্য দেখুন &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>

      {/* Government Fixed Price Notice Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="official-card border-none bg-primary text-white overflow-hidden"
      >
        <div className="flex flex-col md:flex-row">
          <div className="p-8 lg:p-10 md:w-2/3 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-secondary text-white text-xs font-bold px-2 py-1 uppercase rounded-sm tracking-wider">নোটিশ বোর্ড</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">সরকার নির্ধারিত মূল্য জানুন</h2>
            <p className="text-primary-content opacity-90 text-lg max-w-2xl leading-relaxed mb-8">
              নিত্য প্রয়োজনীয় সকল পণ্যের সরকার নির্ধারিত সর্বোচ্চ খুচরা মূল্য তালিকা মিলিয়ে দেখুন। অসঙ্গতি পেলে বা সিন্ডিকেটের শিকার হলে সরাসরি অভিযোগ করুন।
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn bg-white text-primary border-none hover:bg-slate-100 font-bold px-8 shadow-sm">
                মূল্য তালিকা দেখুন
              </button>
              <button className="btn bg-[#1e293b] text-white border-none hover:bg-slate-800 font-bold px-8 shadow-sm gap-2">
                <FaBell className="text-secondary" /> ১৬৪৩০ নম্বরে কল করুন
              </button>
            </div>
          </div>
          <div className="md:w-1/3 bg-[#00523b] p-8 flex items-center justify-center clip-path-slant relative hidden md:flex">
             {/* Simple geometric pattern instead of blurs */}
             <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff), linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff)', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 30px' }}></div>
             <div className="text-center relative z-10">
               <div className="w-24 h-24 mx-auto border-4 border-white border-dashed rounded-full flex items-center justify-center mb-4">
                 <FaShieldAlt className="text-5xl text-white" />
               </div>
               <h3 className="font-bold text-xl">ভোক্তা অধিকার</h3>
               <p className="text-sm opacity-80 uppercase mt-1">জাতীয় হটলাইন</p>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;