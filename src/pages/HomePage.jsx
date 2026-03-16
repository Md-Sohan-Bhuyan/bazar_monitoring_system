// pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Marquee from 'react-fast-marquee';
import { motion } from 'framer-motion';
import { ThreeDots } from 'react-loader-spinner';
import { FaShoppingCart, FaStore, FaChartLine, FaMapMarkerAlt, FaSearch, FaBell, FaShieldAlt } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  // Simulate loading
  useEffect(() => {
    setTimeout(() => {
      setProducts([
        { id: 1, name: 'চাল (মিনিকেট)', price: 60, location: 'কাওরান বাজার', date: '১৫ জানুয়ারি', shop: '১০ নং দোকান' },
        { id: 2, name: 'ডাল (মসুর)', price: 120, location: 'মিরপুর-১', date: '১৫ জানুয়ারি', shop: '৫ নং দোকান' },
        { id: 3, name: 'আলু', price: 35, location: 'শ্যামবাজার', date: '১৪ জানুয়ারি', shop: '১২ নং দোকান' },
        { id: 4, name: 'পেঁয়াজ', price: 45, location: 'কারওয়ান বাজার', date: '১৪ জানুয়ারি', shop: '৮ নং দোকান' },
        { id: 5, name: 'ডিম (প্রতি ডজন)', price: 130, location: 'মিরপুর-১০', date: '১৫ জানুয়ারি', shop: '১৫ নং দোকান' },
        { id: 6, name: 'মাছ (রুই)', price: 350, location: 'যাত্রাবাড়ী', date: '১৫ জানুয়ারি', shop: '২০ নং দোকান' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const stats = [
    { icon: FaShoppingCart, label: 'মোট পণ্য', value: '১৫০+', color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/30' },
    { icon: FaStore, label: 'মোট বাজার', value: '২৫টি', color: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-500/30' },
    { icon: FaChartLine, label: 'আজ আপডেট', value: '৪৫টি', color: 'from-orange-400 to-rose-500', shadow: 'shadow-orange-500/30' },
    { icon: FaMapMarkerAlt, label: 'জেলা কভারেজ', value: '৮টি', color: 'from-purple-500 to-fuchsia-600', shadow: 'shadow-purple-500/30' },
  ];

  const breakingNews = [
    'বাংলাদেশ সরকার কর্তৃক চালের দাম স্থিতিশীল রাখার নির্দেশিকা জারি',
    'ডিমের বাজারে সিন্ডিকেটের বিরুদ্ধে অভিযান পরিচালিত, দাম ৫ টাকা কমেছে',
    'কাওরান বাজারে নতুন সবজির সরবরাহ বৃদ্ধি পেয়েছে',
    'নিত্য প্রয়োজনীয় দ্রব্যের বাজার নিয়ন্ত্রণে ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরের বিশেষ ড্রাইভ',
  ];

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-xl bg-primary/30 pulse-animation"></div>
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl relative z-10 border-4 border-primary/20">
             <span className="text-primary font-bold text-3xl">বি</span>
          </div>
        </div>
        <p className="mt-6 text-xl font-medium text-neutral animate-pulse">তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  console.log('Component Types:', { 
    Marquee: typeof Marquee, 
    ProductCard: typeof ProductCard, 
    motionDiv: typeof motion.div,
    FaShoppingCart: typeof FaShoppingCart
  });

  return (
    <div className="space-y-12 pb-8">
      {/* Real-time Breaking News Ticker */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-2xl p-3 flex items-center overflow-hidden border-l-4 border-l-error"
      >
        <div className="bg-error text-white px-4 py-1.5 rounded-lg flex items-center gap-2 font-bold whitespace-nowrap z-10 flex-shrink-0 shadow-md">
          <div className="w-2 h-2 rounded-full bg-white animate-ping"></div>
          তাজা খবর
        </div>
        
        {/* Temporarily replaced Marquee to debug the object error */}
        <div className="flex overflow-hidden text-neutral font-medium text-[15px] ml-2">
          {breakingNews.map((news, index) => (
            <span key={index} className="mx-8 flex items-center gap-2 whitespace-nowrap">
              <span className="text-error font-bold">●</span> {news}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Hero Section - Premium Aesthetic with Floating Elements */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-neutral-900 via-primary to-indigo-900 text-white shadow-2xl">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 float-animation"></div>
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-secondary opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 float-slow"></div>
        <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-accent animate-ping opacity-70"></div>
        <div className="absolute bottom-1/4 right-1/4 w-3 h-3 rounded-full bg-warning animate-ping opacity-50" style={{ animationDelay: '1s'}}></div>
        
        <div className="hero min-h-[500px] relative z-10 px-6 py-16 lg:py-24">
          <div className="hero-content flex-col lg:flex-row-reverse gap-12 lg:gap-20 max-w-7xl mx-auto w-full justify-between">
            {/* Right side abstract graphic */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
               <div className="relative w-full max-w-md mx-auto aspect-square">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent to-primary rounded-[3rem] rotate-6 opacity-20 float-animation block"></div>
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-[3rem] -rotate-3 p-8 flex flex-col justify-center items-center shadow-2xl float-slow">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                      <FaShieldAlt className="text-6xl text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-center mb-2">স্বচ্ছ বাজার ব্যবস্থা</h3>
                    <p className="text-center text-white/80">সঠিক মূল্যে পণ্য ক্রয় বিক্রয় নিশ্চিতকরণ</p>
                    
                    <div className="mt-8 w-full space-y-3">
                      <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1.5, delay: 0.5 }} className="h-full bg-accent"></motion.div>
                      </div>
                      <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: '90%' }} transition={{ duration: 1.5, delay: 0.8 }} className="h-full bg-info"></motion.div>
                      </div>
                    </div>
                  </div>
               </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 text-center lg:text-left"
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-medium mb-6">
                🚀 বাংলাদেশের প্রথম ডিজিটাল বাজার মনিটরিং
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                সঠিক দামে পণ্য <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">কিনুন নিশ্চিন্তে</span>
              </h1>
              <p className="py-6 text-lg lg:text-xl text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                সরকারি মূল্য তালিকা দেখুন, আপনার এলাকার বাজারের বর্তমান দাম যাচাই করুন এবং অসঙ্গতি পেলে তাৎক্ষণিক অভিযোগ করুন।
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
                <Link to="/search" className="btn btn-secondary btn-lg rounded-full px-8 border-none shadow-[0_0_20px_rgba(251,191,36,0.5)] hover:shadow-[0_0_30px_rgba(251,191,36,0.7)] text-neutral font-bold gap-2">
                  <FaSearch /> মূল্য যাচাই করুন
                </Link>
                <Link to="/locations" className="btn btn-outline border-white text-white hover:bg-white hover:text-primary btn-lg rounded-full px-8 gap-2">
                  <FaMapMarkerAlt /> বাজার সমূহ
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-4">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`bg-gradient-to-br ${stat.color} text-white rounded-2xl p-6 shadow-xl ${stat.shadow} relative overflow-hidden group border border-white/10`}
            >
              {/* decorative circle */}
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white opacity-10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-white/80 font-medium text-sm lg:text-base mb-1">{stat.label}</p>
                  <h3 className="text-3xl lg:text-4xl font-extrabold tracking-tight">{stat.value}</h3>
                </div>
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center transform -rotate-6 group-hover:rotate-0 transition-transform">
                  <stat.icon className="text-2xl" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Latest Products - Grid Layout */}
      <div className="py-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-neutral tracking-tight mb-2">সর্বশেষ আপডেট</h2>
            <div className="h-1.5 w-20 bg-primary rounded-full"></div>
          </div>
          <Link to="/search" className="text-primary font-medium hover:text-secondary hover:underline underline-offset-4 transition-colors hidden sm:block">
            সকল পণ্য দেখুন &rarr;
          </Link>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
        
         <div className="mt-8 text-center sm:hidden">
          <Link to="/search" className="btn btn-outline btn-primary rounded-full w-full">
            সকল পণ্য দেখুন
          </Link>
        </div>
      </div>

      {/* Government Fixed Price Notice Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-2xl p-8 lg:p-12 border border-blue-400/30"
      >
        <div className="absolute right-0 top-0 w-64 h-full bg-white opacity-5 skew-x-12 translate-x-10"></div>
        <div className="absolute left-0 bottom-0 w-32 h-32 bg-secondary opacity-20 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex-1">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <FaBell className="text-2xl text-secondary animate-bounce" />
              </div>
              <h2 className="text-3xl font-extrabold">সরকার নির্ধারিত মূল্য জানুন</h2>
            </div>
            <p className="text-lg text-blue-100 max-w-2xl leading-relaxed">
              নিত্য প্রয়োজনীয় সকল পণ্যের সরকার নির্ধারিত সর্বোচ্চ খুচরা মূল্য তালিকা মিলিয়ে দেখুন। অসঙ্গতি পেলে বা সিন্ডিকেটের শিকার হলে সরাসরি অভিযোগ করুন।
            </p>
          </div>
          <div className="flex-shrink-0 flex flex-col gap-3 w-full md:w-auto">
            <button className="btn bg-white hover:bg-gray-100 text-blue-700 border-none btn-lg rounded-full shadow-xl">
              মূল্য তালিকা দেখুন
            </button>
            <button className="btn btn-outline border-white/50 text-white hover:bg-white/10 hover:border-white rounded-full">
              ☎ ১৬৪৩০ নম্বরে কল করুন
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;