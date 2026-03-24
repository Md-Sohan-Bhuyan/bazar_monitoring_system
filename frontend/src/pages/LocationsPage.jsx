// pages/LocationsPage.jsx
import React from 'react';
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
      case 'critical': return { bg: 'bg-error', text: 'text-error', border: 'border-error' };
      case 'warning': return { bg: 'bg-warning', text: 'text-warning', border: 'border-warning' };
      case 'success': return { bg: 'bg-success', text: 'text-success', border: 'border-success' };
      default: return { bg: 'bg-slate-400', text: 'text-slate-500', border: 'border-slate-300' };
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 mt-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-slate-200 pb-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-3">
             <FaMap className="text-primary" /> বাজার সমূহ
          </h1>
          <p className="text-slate-500 text-base mt-2">আপনার এলাকার বাজারের তালিকা ও বর্তমান মূল্য সূচক পর্যবেক্ষণ করুন।</p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <select className="select select-bordered select-sm bg-white">
            <option>সব এলাকা</option>
            <option>তেজগাঁও</option>
            <option>মিরপুর</option>
            <option>পুরান ঢাকা</option>
          </select>
        </div>
      </div>

      {/* Grid of Locations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {locations.map((location, index) => {
          const styles = getPriceIndexStyles(location.status);
          
          return (
            <div
              key={index}
              className="official-card hover:border-primary/40 group flex flex-col h-full"
            >
              <div className="p-5 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-slate-100 text-slate-500 rounded border border-slate-200 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                      <FaMapMarkerAlt />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg text-slate-800 line-clamp-1" title={location.name}>{location.name}</h2>
                      <p className="text-sm text-slate-500 font-medium">{location.area}</p>
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-slate-100 my-4"></div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm border border-slate-200 rounded p-2 bg-slate-50">
                    <div className="flex items-center gap-2 text-slate-600 font-medium">
                      <FaStore className="text-slate-400" />
                      <span>{location.products} টি পণ্য</span>
                    </div>
                    <div className={`font-bold px-2 py-0.5 rounded text-xs border ${styles.text} ${styles.border} bg-white`}>
                      মূল্য: {location.priceIndex}
                    </div>
                  </div>

                  {/* Price Index Bar */}
                  <div>
                    <div className="flex justify-between text-xs mb-1.5 text-slate-600 font-medium font-sans">
                      <span>বাজার মূল্য সূচক</span>
                      <span>{location.trend}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${styles.bg}`}
                        style={{ width: `${location.trend}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 mt-auto">
                <Link 
                  to={`/search?location=${location.name}`}
                  className="btn btn-sm w-full bg-white text-primary border-slate-300 hover:bg-slate-100 hover:border-primary shadow-sm gap-2"
                >
                  বিস্তারিত তথ্য <FaArrowRight />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Map Placeholder - Official Box */}
      <div className="mt-12 official-card border-none bg-[#1e293b] text-white overflow-hidden flex flex-col md:flex-row">
        <div className="p-8 md:p-12 md:w-3/5">
          <div className="flex items-center gap-3 mb-4">
             <span className="bg-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-wide">আসন্ন বৈশিষ্ট্য</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">ইন্টারেক্টিভ বাজার ম্যাপ</h2>
          <p className="text-slate-300 max-w-xl text-lg leading-relaxed mb-6">
            ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরের পরবর্তী আপডেটে লাইভ ম্যাপ যুক্ত হচ্ছে, যেখানে আপনি এক নজরে আপনার আশেপাশের সব বাজারের রিয়েল-টাইম মূল্য তালিকা দেখতে পারবেন।
          </p>
          <button className="btn btn-primary border-none hover:bg-primary/90 rounded text-white shadow-sm font-semibold">
             বিজ্ঞপ্তি পেতে সাবস্ক্রাইব করুন
          </button>
        </div>
        <div className="md:w-2/5 p-8 bg-slate-800 flex items-center justify-center border-l border-slate-700 min-h-[250px] relative">
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
           <div className="flex flex-col items-center z-10 text-slate-400">
             <FaMapMarkerAlt className="text-6xl mb-4 text-slate-500" />
             <span className="font-semibold tracking-wider uppercase text-sm">ম্যাপ এলাকা</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LocationsPage;