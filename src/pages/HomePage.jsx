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

      {/* Hero Section - Official Standard Format */}
      <div className="bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 lg:p-12 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold uppercase tracking-wider mb-6 w-fit">
              জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তর
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-neutral leading-tight mb-6">
              সঠিক দামে পণ্য <br/>
              <span className="text-primary">কিনুন নিশ্চিন্তে</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              সরকারি মূল্য তালিকা দেখুন, আপনার এলাকার বাজারের বর্তমান দাম যাচাই করুন এবং অসঙ্গতি পেলে তাৎক্ষণিক অভিযোগ করুন।
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/search" className="btn btn-primary text-white border-none shadow-sm hover:bg-primary/90 text-base font-semibold px-8 hover-lift">
                <FaSearch className="mr-2" /> মূল্য যাচাই করুন
              </Link>
              <Link to="/locations" className="btn bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 text-base font-semibold px-8 hover-lift">
                <FaMapMarkerAlt className="mr-2 text-primary" /> বাজার সমূহ
              </Link>
            </div>
          </div>
          
          <div className="bg-slate-50 p-8 lg:p-12 flex items-center justify-center relative">
             <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #006a4e 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
             <div className="official-card p-8 shadow-lg max-w-sm w-full relative z-10">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                    <FaShieldAlt className="text-5xl text-primary drop-shadow-sm" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral">স্বচ্ছ বাজার ব্যবস্থা</h3>
                  <div className="w-12 h-1 bg-secondary mx-auto mb-2"></div>
                  <p className="text-slate-600 font-medium">সঠিক মূল্যে পণ্য ক্রয় বিক্রয় নিশ্চিতকরণ</p>
                  
                  <div className="w-full bg-slate-100 p-4 rounded-md mt-4 text-left border border-slate-200">
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-xs font-bold text-slate-500 uppercase">বাজার মনিটরিং স্ট্যাটাস</span>
                       <span className="text-xs font-bold text-success">সক্রিয়</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 mb-1 overflow-hidden">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <p className="text-[10px] text-slate-500 text-right">আপডেট: ৩ মিনিট আগে</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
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