// components/Footer.jsx
import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-base-200 to-base-300 text-base-content border-t border-base-300">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
                <span className="font-bold text-2xl">বি</span>
              </div>
              <span className="font-bold text-2xl tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                বাজার মনিটর
              </span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed text-justify">
              সরকারি মূল্য তদারকি সিস্টেম - নিত্যপ্রয়োজনীয় দ্রব্যের সঠিক মূল্য নিশ্চিত করতে এবং বাজারের সিন্ডিকেট রুখতে আমাদের এই ডিজিটাল উদ্যোগ।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 relative inline-block">
              দ্রুত লিংক
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {['আমাদের সম্পর্কে', 'যোগাযোগ', 'গোপনীয়তা নীতি', 'শর্তাবলী'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="flex items-center space-x-2 text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors hover:translate-x-2 duration-300">
                    <span className="text-primary/50 text-xs">▶</span>
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
             <h3 className="font-bold text-lg mb-6 relative inline-block">
              যোগাযোগ
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-secondary rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm opacity-80 group">
                <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <FaPhoneAlt />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">১৬৪৩০</span>
                  <span className="text-xs opacity-70">জাতীয় হেল্পলাইন (টোল ফ্রি)</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm opacity-80 group">
                <div className="p-2 bg-secondary/10 rounded-lg text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <FaEnvelope />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium break-all">info@bazarmonitor.gov.bd</span>
                  <span className="text-xs opacity-70">ইমেইল ঠিকানা</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm opacity-80 group">
                <div className="p-2 bg-accent/10 rounded-lg text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  <FaMapMarkerAlt />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">মতিঝিল, ঢাকা-১০০০</span>
                  <span className="text-xs opacity-70">প্রধান কার্যালয়</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Links & Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-6 relative inline-block">
              যুক্ত থাকুন
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <p className="text-sm opacity-80 mb-4">সর্বশেষ আপডেট পেতে নিউজলেটারে সাবস্ক্রাইব করুন</p>
            <div className="flex mb-6">
              <input type="email" placeholder="আপনার ইমেইল..." className="input input-bordered input-sm w-full rounded-r-none focus:outline-none focus:ring-1 focus:ring-primary" />
              <button className="btn btn-primary btn-sm rounded-l-none">যুক্ত হোন</button>
            </div>
            
            <div className="flex space-x-4">
              <motion.a whileHover={{ scale: 1.1, y: -3 }} href="#" className="w-10 h-10 rounded-full bg-base-100 flex items-center justify-center text-xl text-blue-600 shadow-md hover:shadow-lg transition-shadow">
                <FaFacebook />
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, y: -3 }} href="#" className="w-10 h-10 rounded-full bg-base-100 flex items-center justify-center text-xl text-sky-500 shadow-md hover:shadow-lg transition-shadow">
                <FaTwitter />
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, y: -3 }} href="#" className="w-10 h-10 rounded-full bg-base-100 flex items-center justify-center text-xl text-pink-600 shadow-md hover:shadow-lg transition-shadow">
                <FaInstagram />
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, y: -3 }} href="#" className="w-10 h-10 rounded-full bg-base-100 flex items-center justify-center text-xl text-red-600 shadow-md hover:shadow-lg transition-shadow">
                <FaYoutube />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="divider mt-12 mb-6"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-70">
          <p>&copy; {new Date().getFullYear()} বাজার মনিটর সিস্টেম। সর্বস্বত্ব সংরক্ষিত।</p>
          <p className="mt-2 md:mt-0 flex items-center space-x-1">
            <span>কারিগরি সহায়তায়:</span>
            <span className="font-bold text-primary">আইসিটি বিভাগ</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;