import React from 'react';
import { FaGlobeAsia } from 'react-icons/fa';

const NationalPortalPage = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 space-y-8 min-h-[70vh]">
      <div className="official-card p-10 bg-gradient-to-br from-secondary/10 to-transparent border-l-4 border-l-secondary">
        <h1 className="text-3xl font-extrabold text-neutral flex items-center gap-4">
          <FaGlobeAsia className="text-secondary" />
          জাতীয় তথ্য বাতায়ন
        </h1>
        <p className="text-slate-600 mt-4 leading-relaxed max-w-4xl text-lg">
          সরকারি সকল সেবা এক ঠিকানায়। বাংলাদেশ সরকারের সকল মন্ত্রণালয়, বিভাগ, এবং অধিদপ্তরের সম্মিলিত ওয়েব পোর্টাল।
        </p>
        <a href="https://bangladesh.gov.bd" target="_blank" rel="noreferrer" className="btn btn-primary mt-6">
          মূল পোর্টালে ভিজিট করুন
        </a>
      </div>
    </div>
  );
};

export default NationalPortalPage;
