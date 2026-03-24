// components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaYoutube, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#1e293b] text-slate-300 border-t-4 border-primary">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex flex-col space-y-2 mb-4">
              <span className="font-bold text-2xl text-white tracking-tight">
                বাজার মনিটর
              </span>
              <span className="text-sm font-medium text-slate-400">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              নিত্যপ্রয়োজনীয় দ্রব্যের সঠিক ও ন্যায্য মূল্য নিশ্চিত করতে এবং বাজারের সিন্ডিকেট রুখতে জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তরের একটি ডিজিটাল উদ্যোগ।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg text-white mb-6 uppercase tracking-wider text-sm">
              গুরুত্বপূর্ণ লিংক
            </h3>
            <ul className="space-y-3">
                <li>
                  <Link to="/ministry" className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <span className="text-primary text-xs">▶</span><span>মন্ত্রণালয় এর ওয়েবসাইট</span>
                  </Link>
                </li>
                <li>
                  <Link to="/department" className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <span className="text-primary text-xs">▶</span><span>ভোক্তা অধিকার সংরক্ষণ</span>
                  </Link>
                </li>
                <li>
                  <Link to="/national-portal" className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <span className="text-primary text-xs">▶</span><span>জাতীয় তথ্য বাতায়ন</span>
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <span className="text-primary text-xs">▶</span><span>গোপনীয়তা নীতি</span>
                  </Link>
                </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
             <h3 className="font-bold text-lg text-white mb-6 uppercase tracking-wider text-sm">
              যোগাযোগ
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <div className="p-2 bg-slate-800 rounded text-slate-400 shrink-0">
                  <FaPhoneAlt />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-white">১৬৪৩০</span>
                  <span className="text-xs text-slate-500">জাতীয় ভোক্তা অভিযোগ কেন্দ্র</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <div className="p-2 bg-slate-800 rounded text-slate-400 shrink-0">
                  <FaEnvelope />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-slate-300">nccc@dncrp.gov.bd</span>
                  <span className="text-xs text-slate-500">ইমেইল ঠিকানা</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <div className="p-2 bg-slate-800 rounded text-slate-400 shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-slate-300">১ কারওয়ান বাজার, টিসিবি ভবন</span>
                  <span className="text-xs text-slate-500">ঢাকা-১২১৫, বাংলাদেশ</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Links & Newsletter */}
          <div>
            <h3 className="font-bold text-lg text-white mb-6 uppercase tracking-wider text-sm">
              যুক্ত থাকুন
            </h3>
            <p className="text-sm text-slate-400 mb-4">বাজারের সর্বশেষ আপডেট পেতে সাবস্ক্রাইব করুন</p>
            <div className="flex mb-6">
              <input type="email" placeholder="আপনার ইমেইল..." className="px-3 py-2 w-full text-sm rounded-l bg-slate-800 border-slate-700 text-white focus:outline-none focus:border-primary border" />
              <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-r text-sm font-medium transition-colors">যুক্ত হোন</button>
            </div>
            
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 rounded bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#1877f2] transition-colors">
                <FaFacebook />
              </a>
              <a href="#" className="w-9 h-9 rounded bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#1da1f2] transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="w-9 h-9 rounded bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#ff0000] transition-colors">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="h-px bg-slate-800 mt-12 mb-6"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} গণপ্রজাতন্ত্রী বাংলাদেশ সরকার। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <span>কারিগরি সহায়তায়:</span>
            <span className="font-bold text-slate-400">তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;