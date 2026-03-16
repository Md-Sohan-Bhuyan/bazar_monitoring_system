// pages/ProductDetailsPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ThreeDots } from 'react-loader-spinner';
import { FaArrowLeft, FaMapMarkerAlt, FaStore, FaCalendarAlt, FaHistory, FaPhoneAlt, FaExclamationTriangle, FaCheckCircle, FaChartLine, FaShareAlt } from 'react-icons/fa';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setProduct({
        id: parseInt(id),
        name: 'চাল (মিনিকেট)',
        price: 65, // Let's make it higher than gov to show warning
        govPrice: 58,
        location: 'কাওরান বাজার',
        date: '১৫ জানুয়ারি',
        shop: '১০ নং দোকান',
        description: 'প্রিমিয়াম মানের মিনিকেট চাল। সরাসরি কৃষক থেকে সংগ্রহকৃত, পরিষ্কার ও বাছাইকৃত।',
        history: [
          { date: '১৫ জানুয়ারি', price: 65 },
          { date: '১৪ জানুয়ারি', price: 62 },
          { date: '১৩ জানুয়ারি', price: 62 },
          { date: '১২ জানুয়ারি', price: 58 },
          { date: '১১ জানুয়ারি', price: 58 },
        ]
      });
      setLoading(false);
    }, 800);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center">
        <ThreeDots color="#4A90E2" height={80} width={80} />
        <p className="mt-4 text-neutral/60 font-medium animate-pulse">তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-4">
        <div className="w-24 h-24 bg-error/10 text-error rounded-full flex items-center justify-center text-5xl">
          <FaExclamationTriangle />
        </div>
        <h2 className="text-3xl font-bold text-neutral">পণ্য পাওয়া যায়নি!</h2>
        <p className="text-neutral/60">আপনি যে পণ্যটি খুঁজছেন তা আমাদের সিস্টেমে নেই।</p>
        <Link to="/" className="btn btn-primary rounded-full px-8 shadow-lg mt-4">হোম পেজে ফিরে যান</Link>
      </div>
    );
  }

  const isOverpriced = product.price > product.govPrice;
  const priceDiff = Math.abs(product.price - product.govPrice);
  const diffPercent = ((priceDiff / product.govPrice) * 100).toFixed(1);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto space-y-6 pb-12"
    >
      <div className="flex items-center justify-between mb-4 mt-6">
        <Link to={-1} className="btn btn-ghost hover:bg-base-200 gap-2 rounded-full pl-2 pr-6">
          <div className="p-2 bg-white rounded-full shadow-sm"><FaArrowLeft /></div> ফিরে যান
        </Link>
        <button className="btn btn-circle btn-ghost shadow-sm bg-base-100/50 backdrop-blur-md">
          <FaShareAlt className="text-primary hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Main Product Card */}
      <div className={"card bg-base-100 shadow-2xl border-t-8 " + (isOverpriced ? "border-error" : "border-success")}>
        <div className="card-body p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-3">
                <div className={`badge badge-lg p-4 font-bold ${isOverpriced ? 'bg-error/10 text-error border-error/20' : 'bg-success/10 text-success border-success/20'}`}>
                  {isOverpriced ? 'অতিরিক্ত মূল্য' : 'ন্যায্য মূল্য'}
                </div>
                <span className="text-neutral/50 text-sm flex items-center gap-1"><FaCalendarAlt /> সর্বশেষ আপডেট: {product.date}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-neutral tracking-tight">{product.name}</h1>
              <p className="text-neutral/70 text-lg leading-relaxed max-w-2xl">{product.description}</p>
              
              {/* Quick Info Tags */}
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 bg-base-200 px-4 py-2 rounded-full text-sm font-medium">
                  <FaMapMarkerAlt className="text-primary" /> {product.location}
                </div>
                <div className="flex items-center gap-2 bg-base-200 px-4 py-2 rounded-full text-sm font-medium">
                  <FaStore className="text-secondary" /> {product.shop}
                </div>
              </div>
            </div>
            
            {/* Pricing Card */}
            <div className="bg-base-50 p-6 rounded-3xl border border-base-200 shadow-inner min-w-[300px] w-full md:w-auto relative overflow-hidden">
               {isOverpriced && <div className="absolute top-0 right-0 w-32 h-32 bg-error opacity-10 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>}
               {!isOverpriced && <div className="absolute top-0 right-0 w-32 h-32 bg-success opacity-10 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>}
               
               <div className="relative z-10 text-center md:text-right space-y-4">
                  <div>
                    <p className="text-neutral/60 font-medium mb-1">বর্তমান বাজার মূল্য</p>
                    <div className="text-5xl font-extrabold text-neutral flex items-baseline md:justify-end justify-center gap-1">
                      <span className="text-3xl font-bold text-neutral/50">৳</span>{product.price}
                      <span className="text-lg text-neutral/50 font-medium">/কেজি</span>
                    </div>
                  </div>
                  
                  <div className="divider opacity-50 my-2"></div>
                  
                  <div>
                    <p className="text-neutral/60 font-medium mb-1">সরকার নির্ধারিত মূল্য</p>
                    <div className="text-2xl font-bold text-primary">৳{product.govPrice} /কেজি</div>
                  </div>
                  
                  {isOverpriced ? (
                    <div className="flex items-center gap-2 bg-error/10 text-error p-3 rounded-xl justify-center font-semibold mt-4 shadow-sm">
                      <FaExclamationTriangle className="text-xl shrink-0" /> 
                      <span className="text-left text-sm">নির্ধারিত মূল্যের চেয়ে ৳{priceDiff} ({diffPercent}%) বেশি!</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 bg-success/10 text-success p-3 rounded-xl justify-center font-semibold mt-4 shadow-sm">
                      <FaCheckCircle className="text-xl" /> 
                      <span>সঠিক মূল্যে বিক্রি হচ্ছে</span>
                    </div>
                  )}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout for History & Warning */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Price History */}
        <div className="lg:col-span-2 card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body p-6">
            <h3 className="card-title text-xl font-bold flex items-center gap-2 mb-4">
              <FaChartLine className="text-primary" /> মূল্যের ইতিহাস (গত ৫ দিন)
            </h3>
            
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="bg-base-200 text-neutral">
                    <th className="rounded-l-xl">তারিখ</th>
                    <th>বাজার মূল্য</th>
                    <th>নির্ধারিত মূল্য</th>
                    <th className="rounded-r-xl text-right">অবস্থা</th>
                  </tr>
                </thead>
                <tbody>
                  {product.history.map((h, i) => {
                    const diff = h.price > product.govPrice;
                    return (
                      <tr key={i} className="hover:bg-base-50 transition-colors border-b border-base-100 last:border-0 hover:shadow-sm">
                        <td className="font-medium">{h.date}</td>
                        <td className="font-bold text-lg">৳{h.price}</td>
                        <td className="text-neutral/70">৳{product.govPrice}</td>
                        <td className="text-right">
                          {diff ? (
                            <span className="inline-flex items-center gap-1 bg-error/10 text-error px-3 py-1 rounded-full text-sm font-semibold">
                               অতিরিক্ত ৳{(h.price - product.govPrice)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-success/10 text-success px-3 py-1 rounded-full text-sm font-semibold">
                               সঠিক মূল্য
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Action / Complaint Card */}
        <div className="space-y-6">
          <div className="card bg-gradient-to-br from-error to-red-600 text-white shadow-xl shadow-error/20 relative overflow-hidden">
             {/* Decorative background shapes */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl translate-x-10 -translate-y-10"></div>
             <div className="absolute bottom-0 left-0 w-24 h-24 bg-black opacity-10 rounded-full blur-xl -translate-x-5 translate-y-5"></div>
             
             <div className="card-body relative z-10 p-6">
                <h3 className="card-title text-xl font-bold flex items-center gap-2 mb-2">
                  <FaExclamationTriangle className="text-3xl drop-shadow-md" /> অভিযোগ করুন
                </h3>
                <p className="text-white/90 text-sm leading-relaxed mb-6">
                  দোকানী যদি সরকার নির্ধারিত মূল্যের চেয়ে বেশি দাম রাখে, তবে নিচে অভিযোগ করতে পারেন। আপনার অভিযোগটি সরাসরি ভোক্তা অধিদপ্তরে জমা হবে।
                </p>
                <div className="space-y-3">
                  <button className="btn bg-white text-error hover:bg-base-200 border-none w-full gap-2 text-lg rounded-xl shadow-lg transform hover:-translate-y-1 transition-all">
                    <FaPhoneAlt /> ১৬৪৩০ কল করুন
                  </button>
                  <button className="btn btn-outline border-white/50 text-white hover:bg-white/20 hover:border-white w-full rounded-xl transition-all backdrop-blur-sm">
                    অনলাইনে অভিযোগ দিন
                  </button>
                </div>
             </div>
          </div>
          
          <div className="card bg-primary/5 border border-primary/20 shadow-sm">
            <div className="card-body p-6 text-center">
               <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2">
                 <FaCheckCircle className="text-2xl" />
               </div>
               <h4 className="font-bold text-neutral mb-1">তথ্য যাচাইকৃত</h4>
               <p className="text-xs text-neutral/60">এই তথ্যগুলো সর্বশেষ {product.date} তারিখে সরকারি সূত্র ও বাজার প্রতিনিধি কর্তৃক যাচাইকৃত।</p>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default ProductDetailsPage;
