import React from 'react';
import { FaBuilding, FaInfoCircle } from 'react-icons/fa';

const MinistryPage = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 space-y-8 min-h-[70vh]">
      <div className="official-card p-10 bg-gradient-to-br from-primary/10 to-transparent border-l-4 border-l-primary">
        <h1 className="text-3xl font-extrabold text-neutral flex items-center gap-4">
          <FaBuilding className="text-primary" />
          বাণিজ্য মন্ত্রণালয়
        </h1>
        <p className="text-slate-600 mt-4 leading-relaxed max-w-4xl text-lg">
          বাণিজ্য মন্ত্রণালয় বাংলাদেশের অভ্যন্তরীণ ও বৈদেশিক বাণিজ্য পরিচালনা, নিত্যপ্রয়োজনীয় দ্রব্যের বাজার নিয়ন্ত্রণ এবং ভোক্তা অধিকার সংরক্ষণে গুরুত্বপূর্ণ ভূমিকা পালন করে। 
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="official-card p-8">
            <h2 className="text-xl font-bold text-neutral mb-4 border-b pb-2">আমাদের লক্ষ্য</h2>
            <ul className="list-disc pl-5 space-y-3 text-slate-700">
              <li>জনগণের দোরগোড়ায় ন্যায্যমূল্যে পরিচ্ছন্ন ও নিরাপদ বাজার ব্যবস্থা নিশ্চিত করা।</li>
              <li>ভোক্তার অধিকার রক্ষা ও বাজার সিন্ডিকেট রুখে দেওয়া।</li>
              <li>ডিএমআইএস (DMIS) এর মতো রিয়েল-টাইম মনিটরিং ব্যবস্থা স্থাপন।</li>
            </ul>
         </div>
         <div className="official-card p-8 bg-slate-50 border-r-4 border-r-secondary text-right">
            <h2 className="text-xl font-bold text-neutral mb-4 border-b pb-2">যোগাযোগের ঠিকানা</h2>
            <p className="text-slate-700 font-medium">বাণিজ্য মন্ত্রণালয়</p>
            <p className="text-slate-600">ভবন ২, বাংলাদেশ সচিবালয়, ঢাকা-১০০০</p>
            <p className="text-slate-600">ওয়েবসাইট: <a href="http://mincom.gov.bd" target="_blank" rel="noreferrer" className="text-primary underline">mincom.gov.bd</a></p>
         </div>
      </div>
    </div>
  );
};

export default MinistryPage;
