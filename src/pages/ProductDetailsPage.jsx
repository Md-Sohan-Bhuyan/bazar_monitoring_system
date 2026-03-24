// pages/ProductDetailsPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { FaMapMarkerAlt, FaStore, FaCalendarAlt, FaExclamationTriangle, FaArrowLeft, FaHistory, FaCheckCircle, FaChartLine } from 'react-icons/fa';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${API_URL}/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        } else {
          setError('পণ্যটি পাওয়া যায়নি');
        }
      } catch (err) {
        setError('সার্ভার ত্রুটি');
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center space-y-4">
        <div className="w-16 h-16 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
        <p className="text-lg font-medium text-slate-500">তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold text-error">{error || 'কোন তথ্য পাওয়া যায়নি'}</h2>
        <Link to="/search" className="btn btn-primary mt-4">অনুসন্ধানে ফিরে যান</Link>
      </div>
    );
  }

  const currentPrice = product.price;
  const previousPrice = product.priceHistory && product.priceHistory.length > 1 
    ? product.priceHistory[product.priceHistory.length - 2].price 
    : currentPrice;
    
  const isDown = currentPrice < previousPrice;
  const percentChange = previousPrice > 0 ? Math.abs(((currentPrice - previousPrice) / previousPrice) * 100).toFixed(1) : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 mt-6">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center gap-4 text-sm font-medium text-slate-500 mb-6">
        <Link to="/" className="hover:text-primary transition-colors flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-slate-100">
          <FaArrowLeft /> ফিরে যান
        </Link>
        <span className="text-slate-300">/</span>
        <Link to="/search" className="hover:text-primary transition-colors">পণ্য তালিকা</Link>
        <span className="text-slate-300">/</span>
        <span className="text-slate-800">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Product Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="official-card p-6 md:p-8">
            <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
              <div>
                <h1 className="text-3xl font-extrabold text-neutral tracking-tight mb-2">{product.name}</h1>
                <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-success"></span>
                  অত্যাবশ্যকীয় পণ্য
                </div>
              </div>
              <div className="px-3 py-1 bg-slate-100 border border-slate-200 rounded text-slate-700 font-bold text-sm">
                ১ কেজি
              </div>
            </div>

            <div className="mb-8">
              <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">সর্বশেষ বাজার মূল্য</p>
              <div className="flex items-end gap-3 mb-2">
                <span className="text-5xl font-extrabold text-neutral tracking-tighter">৳{currentPrice}</span>
                {currentPrice !== previousPrice && previousPrice !== 0 && (
                  <div className={`flex items-center text-sm font-bold px-2 py-1 rounded bg-slate-100 ${isDown ? 'text-success' : 'text-error'}`}>
                    {isDown ? '↓' : '↑'} {percentChange}% {isDown ? 'কমেছে' : 'বেড়েছে'}
                  </div>
                )}
              </div>
              
              <div className="p-3 bg-secondary/10 border border-secondary/20 rounded mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-secondary">সরকার নির্ধারিত মূল্য:</span>
                  <span className="text-lg font-bold text-secondary">৳{product.govtPrice}</span>
                </div>
                {currentPrice > product.govtPrice && (
                  <p className="text-xs text-error mt-1 font-medium bg-error/10 px-2 py-1 inline-block rounded">
                    সতর্কতা: বাজার মূল্য নির্ধারিত মূল্যের চেয়ে বেশি!
                  </p>
                )}
                {currentPrice <= product.govtPrice && (
                  <p className="text-xs text-success mt-2 font-medium flex items-center gap-1">
                    <FaCheckCircle /> নির্ধারিত সীমার মধ্যে রয়েছে
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-100 pt-6">
              <h3 className="font-bold text-slate-800 text-lg mb-4">বাজারের তথ্য</h3>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-slate-400 mt-1" />
                <div>
                  <p className="text-sm text-slate-500 font-medium">বাজারের নাম</p>
                  <p className="font-bold text-slate-800">{product.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaStore className="text-slate-400 mt-1" />
                <div>
                  <p className="text-sm text-slate-500 font-medium">দোকান</p>
                  <p className="font-bold text-slate-800">{product.shop}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaCalendarAlt className="text-slate-400 mt-1" />
                <div>
                  <p className="text-sm text-slate-500 font-medium">সর্বশেষ আপডেট</p>
                  <p className="font-bold text-slate-800">{product.date}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Box */}
          <div className="official-card p-6 bg-slate-50 border-t-4 border-t-error">
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
              <FaExclamationTriangle className="text-error" /> অভিযোগ করুন
            </h3>
            <p className="text-sm text-slate-600 mb-5 leading-relaxed">
              যদি আপনি এই দোকানে সরকার নির্ধারিত মূল্যের চেয়ে বেশি দামে পণ্য বিক্রির প্রমাণ পেয়ে থাকেন, তবে অনুগ্রহপূর্বক অভিযোগ দায়ের করুন।
            </p>
            <button className="btn w-full bg-error hover:bg-red-600 text-white border-none shadow-sm font-bold">
              অভিযোগ দায়ের করুন
            </button>
          </div>
        </div>

        {/* Right Column - Charts and History */}
        <div className="lg:col-span-2 space-y-6">
          {/* Chart Section */}
          <div className="official-card p-6 md:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                  <FaChartLine className="text-primary" /> মূল্য পরিবর্তনের ধরন
                </h2>
                <p className="text-sm text-slate-500 font-medium mt-1">বিগত ১৫ দিনের বাজার মূল্য বনাম সরকারী মূল্য</p>
              </div>
              <select className="select select-bordered select-sm mt-4 sm:mt-0 bg-white">
                <option>বিগত ১৫ দিন</option>
                <option>বিগত ১ মাস</option>
                <option>বিগত ৩ মাস</option>
              </select>
            </div>
            
            <div className="h-80 w-full bg-white rounded-lg p-2 border border-slate-100">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={product.priceHistory || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    stroke="#94a3b8" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#94a3b8" 
                    fontSize={12}
                    tickFormatter={(value) => `৳${value}`}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                    itemStyle={{ fontWeight: 'bold' }}
                  />
                  <ReferenceLine 
                    y={product.govtPrice} 
                    stroke="#0284c7" 
                    strokeDasharray="4 4" 
                    label={{ position: 'top', value: `নির্ধারিত মূল্য (৳${product.govtPrice})`, fill: '#0284c7', fontSize: 12, fontWeight: 'bold' }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    name="বাজার মূল্য" 
                    stroke="#006a4e" 
                    strokeWidth={3}
                    dot={{ fill: '#006a4e', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, fill: '#006a4e', stroke: '#fff' }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* History Details Table */}
          <div className="official-card overflow-hidden">
            <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50">
              <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                <FaHistory className="text-primary" /> বিগত পরিদর্শনের তথ্য
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 text-sm">
                    <th className="p-4 font-bold uppercase tracking-wider">তারিখ</th>
                    <th className="p-4 font-bold uppercase tracking-wider">পরিদর্শক</th>
                    <th className="p-4 font-bold uppercase tracking-wider">বাজার মূল্য</th>
                    <th className="p-4 font-bold uppercase tracking-wider">অবস্থা</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {product.priceHistory && product.priceHistory.map((history, i) => {
                    const diffStatus = history.price > history.govtPrice ? 'অতিরিক্ত মূল্য' 
                                     : history.price < history.govtPrice ? 'সঠিক মূল্য' : 'সঠিক মূল্য';
                    
                    const isWarning = history.price > history.govtPrice;
                    
                    return (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-medium text-slate-800">{history.date}</td>
                        <td className="p-4 text-slate-600">ভোক্তা অধিকার টিম</td>
                        <td className="p-4 font-bold text-slate-800">৳{history.price}</td>
                        <td className="p-4">
                           {isWarning ? (
                              <span className="px-2.5 py-1 bg-error/10 text-error rounded text-xs font-bold flex items-center w-fit gap-1">
                                <FaExclamationTriangle /> অতিরিক্ত মূল্য
                              </span>
                           ) : (
                              <span className="px-2.5 py-1 bg-success/10 text-success rounded text-xs font-bold w-fit inline-block">সঠিক মূল্য</span>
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
      </div>
    </div>
  );
};

export default ProductDetailsPage;
