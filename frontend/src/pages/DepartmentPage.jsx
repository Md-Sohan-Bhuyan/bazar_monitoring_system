import React from 'react';
import { FaShieldAlt, FaPhoneAlt } from 'react-icons/fa';

const DepartmentPage = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 space-y-8 min-h-[70vh]">
      <div className="official-card p-10 bg-gradient-to-br from-error/10 to-transparent border-l-4 border-l-error">
        <h1 className="text-3xl font-extrabold text-neutral flex items-center gap-4">
          <FaShieldAlt className="text-error" />
          জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তর
        </h1>
        <p className="text-slate-600 mt-4 leading-relaxed max-w-4xl text-lg">
          যে কোনো ব্যবসায়ী কর্তৃক সরকার নির্ধারিত মূল্যের চেয়ে বেশি দামে পণ্য বিক্রয়, ওজনে কম দেওয়া, বা মেয়াদোত্তীর্ণ পণ্য বিক্রয়ের বিরুদ্ধে অভিযান ও আইনি ব্যবস্থা গ্রহণ করা আমাদের প্রধান দায়িত্ব।
        </p>
      </div>

      <div className="official-card p-8 bg-error/5 border border-error/20">
         <h2 className="text-2xl font-bold text-error mb-4 flex items-center gap-2">
            <FaPhoneAlt /> সরাসরি অভিযোগ কেন্দ্র
         </h2>
         <p className="text-slate-700 mb-6 font-medium text-lg">
           ভোক্তা হিসেবে আপনি যদি প্রতারিত হন, তবে নিচের নাম্বারে কল করে সরাসরি আপনার অভিযোগ নিবন্ধন করুন:
         </p>
         <div className="flex items-center gap-6">
           <img src="/hotline.png" alt="Hotline Icon" className="w-20 h-20 md:w-24 md:h-24 object-contain filter drop-shadow hover-lift" />
           <div className="inline-block px-8 py-4 bg-white border-2 border-error rounded-xl shadow-sm text-4xl font-black text-neutral">
              ১৬৪৩০
           </div>
         </div>
      </div>
    </div>
  );
};

export default DepartmentPage;
