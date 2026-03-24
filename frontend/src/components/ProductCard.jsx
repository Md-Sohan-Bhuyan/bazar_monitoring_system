// components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaStore, FaArrowRight, FaArrowDown, FaArrowUp } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  // Simulate price trend
  // Simulate price trend based on id
  const isPriceDown = product.id ? product.id.toString().charCodeAt(product.id.toString().length - 1) % 2 === 0 : true;

  return (
    <div className="official-card overflow-hidden group hover:border-primary/30 transition-colors">
      <div className="p-5 border-b border-slate-100 bg-slate-50 flex justify-between items-start">
        <h2 className="font-bold text-lg text-neutral truncate pr-2">
          {product.name}
        </h2>
        <div className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-xs font-semibold whitespace-nowrap">
          ১ কেজি
        </div>
      </div>
      
      <div className="p-5">
        <div className="mb-4">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">সর্বশেষ মূল্য</p>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-extrabold text-neutral tracking-tight">
              ৳{product.price}
            </span>
            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-sm mb-1 ${isPriceDown ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
               {isPriceDown ? <FaArrowDown className="text-[10px]" /> : <FaArrowUp className="text-[10px]" />}
               <span>{isPriceDown ? '২%' : '১%'}</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-2 mt-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FaMapMarkerAlt className="text-slate-400 w-4" />
            <span className="font-medium truncate">{product.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FaStore className="text-slate-400 w-4" />
            <span className="font-medium truncate">{product.shop}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FaCalendarAlt className="text-slate-400 w-4" />
            <span>আপডেট: {product.date}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-slate-50 border-t border-slate-100">
        <Link 
          to={`/product/${product.id}`} 
          className="btn btn-sm w-full bg-white hover:bg-slate-100 text-neutral border border-slate-300 font-semibold gap-2 shadow-sm"
        >
          বিস্তারিত তথ্য <FaArrowRight className="group-hover:translate-x-1 transition-transform text-slate-400" />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;