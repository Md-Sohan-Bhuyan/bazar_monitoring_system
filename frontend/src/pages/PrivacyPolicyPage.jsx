import React from 'react';
import { FaUserSecret } from 'react-icons/fa';

const PrivacyPolicyPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-8 min-h-[70vh]">
      <div className="official-card p-8 sm:p-12">
        <h1 className="text-3xl font-extrabold text-neutral flex items-center gap-4 mb-8">
          <FaUserSecret className="text-primary" />
          গোপনীয়তা নীতি
        </h1>
        <div className="space-y-6 text-slate-700 leading-relaxed text-justify">
          <p>
            বাজার মনিটরিং সিস্টেম (Bazar Monitoring System) বাংলাদেশ সরকারের একটি সরকারি প্ল্যাটফর্ম। ব্যবহারকারীদের তথ্যের গোপনীয়তা রক্ষা করা আমাদের অন্যতম প্রধান অগ্রাধিকার।
          </p>
          <h2 className="text-xl font-bold text-neutral mt-8">১. তথ্য সংগ্রহ</h2>
          <p>
            অভিযোগ দায়ের বা মতামত প্রদানের সময় আমরা আপনার নাম, ফোন নম্বর, এবং ইমেইল ঠিকানা সংগ্রহ করতে পারি। এই তথ্য শুধুমাত্র আপনার দায়েরকৃত অভিযোগের ফলোআপের জন্য ব্যবহৃত হবে।
          </p>
          
          <h2 className="text-xl font-bold text-neutral mt-8">২. তথ্য ব্যবহার</h2>
          <p>
            সরবরাহকৃত ডেটা সিস্টেমের উন্নয়নে এবং বাজার স্থিতিশীল রাখার সিদ্ধান্ত গ্রহণে ব্যবহৃত হয়। কোনো ব্যক্তিগত তথ্য তৃতীয় মহলের কাছে বিক্রীত বা হস্তান্তরিত করা হবে না।
          </p>

          <h2 className="text-xl font-bold text-neutral mt-8">৩. নিরাপত্তা</h2>
          <p>
            আপনার তথ্য সুরক্ষিত রাখতে আমরা আন্তর্জাতিক মানের সাইবার সিকিউরিটি প্রটোকল এবং এনক্রিপশন ব্যবহার করি।
          </p>
          
          <div className="mt-8 p-4 bg-slate-50 border-l-4 border-l-primary rounded text-sm text-slate-500">
            সর্বশেষ আপডেট: মার্চ ২০২৬
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
