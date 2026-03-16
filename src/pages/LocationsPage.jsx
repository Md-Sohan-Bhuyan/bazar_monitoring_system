// pages/LocationsPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaStore, FaArrowRight, FaMap } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const LocationsPage = () => {
  const locations = [
    { name: 'কাওরান বাজার', products: 145, area: 'তেজগাঁও', priceIndex: 'উচ্চ', status: 'critical', trend: 85 },
    { name: 'মিরপুর-১', products: 138, area: 'মিরপুর', priceIndex: 'মধ্যম', status: 'warning', trend: 60 },
    { name: 'শ্যামবাজার', products: 242, area: 'পুরান ঢাকা', priceIndex: 'নিম্ন', status: 'success', trend: 30 },
    { name: 'মোহাম্মদপুর কৃষি মার্কেট', products: 150, area: 'মোহাম্মদপুর', priceIndex: 'মধ্যম', status: 'warning', trend: 55 },
    { name: 'মিরপুর-১০', products: 135, area: 'মিরপুর', priceIndex: 'মধ্যম', status: 'warning', trend: 50 },
    { name: 'যাত্রাবাড়ী আড়ৎ', products: 330, area: 'যাত্রাবাড়ী', priceIndex: 'নিম্ন', status: 'success', trend: 20 },
    { name: 'গুলশান ডিএনসিসি', products: 125, area: 'গুলশান', priceIndex: 'উচ্চ', status: 'critical', trend: 95 },
    { name: 'উত্তরা আজমপুর', products: 140, area: 'উত্তরা', priceIndex: 'মধ্যম', status: 'warning', trend: 65 },
  ];

  const getPriceIndexStyles = (status) => {
    switch(status) {
      case 'critical': return { badge: 'bg-error/10 text-error border-error/20', bar: 'bg-error' };
      case 'warning': return { badge: 'bg-warning/10 text-warning border-warning/20', bar: 'bg-warning' };
      case 'success': return { badge: 'bg-success/10 text-success border-success/20', bar: 'bg-success' };
      default: return { badge: 'bg-base-200 text-neutral', bar: 'bg-neutral' };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-12">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto mt-4"
      >
        <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
          <FaMap className="text-4xl text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-neutral tracking-tight mb-4">বাজার সমূহ</h1>
        <p className="text-neutral/70 text-lg">আপনার এলাকার বাজারের তালিকা দেখুন এবং বর্তমান মূল্যের সার্বিক অবস্থা সম্পর্কে জানুন।</p>
      </motion.div>

      {/* Grid of Locations */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {locations.map((location, index) => {
          const styles = getPriceIndexStyles(location.status);
          
          return (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -8 }}
              className="card bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="card-body p-6">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <FaMapMarkerAlt className="text-lg" />
                    </div>
                    <div>
                      <h2 className="card-title text-lg font-bold line-clamp-1" title={location.name}>{location.name}</h2>
                      <p className="text-sm text-neutral/60">{location.area}</p>
                    </div>
                  </div>
                </div>

                <div className="divider my-2 opacity-50"></div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-neutral/80">
                      <FaStore className="text-secondary" />
                      <span className="font-medium">{location.products} টি পণ্য</span>
                    </div>
                    <div className={`badge border ${styles.badge} font-bold py-3`}>
                      মূল্য: {location.priceIndex}
                    </div>
                  </div>

                  {/* Price Index Bar */}
                  <div>
                    <div className="flex justify-between text-xs mb-1 text-neutral/60 font-medium">
                      <span>মূল্য সূচক লেভেল</span>
                      <span>{location.trend}%</span>
                    </div>
                    <div className="w-full h-2 bg-base-200 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${location.trend}%` }}
                        transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                        className={`h-full ${styles.bar}`}
                      ></motion.div>
                    </div>
                  </div>
                </div>

                <div className="card-actions mt-6">
                  <Link 
                    to={`/search?location=${location.name}`}
                    className="btn btn-outline hover:btn-primary w-full gap-2 rounded-xl group-hover:border-primary group-hover:text-primary transition-all"
                  >
                    পণ্যের তালিকা দেখুন <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Map Placeholder - Premium Glass Look */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="card relative overflow-hidden mt-12 shadow-2xl rounded-3xl border border-primary/20"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-indigo-900 opacity-90"></div>
        {/* Placeholder map grid pattern */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        <div className="card-body relative z-10 py-16 text-center text-white flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,255,255,0.2)] border border-white/20 relative">
            <div className="absolute inset-0 rounded-full border border-white/50 animate-ping opacity-75"></div>
            <FaMapMarkerAlt className="text-4xl text-secondary" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">ইন্টারেক্টিভ ম্যাপ শীঘ্রই আসছে</h2>
          <p className="text-white/80 max-w-xl mx-auto text-lg leading-relaxed mb-8">
            পরবর্তী আপডেটে আমরা লাইভ ম্যাপ যুক্ত করছি, যেখানে আপনি এক ক্লিকেই আপনার আশেপাশের সব বাজারের রিয়েল-টাইম মূল্য তালিকা দেখতে পারবেন।
          </p>
          <button className="btn btn-secondary rounded-full px-8 shadow-lg shadow-secondary/30 text-neutral font-bold tracking-wide">
             বিজ্ঞপ্তি পেতে সাবস্ক্রাইব করুন
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default LocationsPage;