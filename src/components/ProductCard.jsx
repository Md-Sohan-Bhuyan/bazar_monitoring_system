// components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaStore, FaArrowRight, FaArrowDown, FaArrowUp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  // Simulate price trend for premium feel
  const isPriceDown = product.id % 2 === 0;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="card bg-base-100 shadow-xl hover:shadow-2xl border border-base-200 overflow-hidden group relative"
    >
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-primary/20 blur-2xl group-hover:bg-primary/30 transition-all duration-500"></div>
      
      <div className="card-body p-6 relative z-10">
        <div className="flex justify-between items-start mb-2">
          <h2 className="card-title text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-neutral group-hover:to-primary transition-all duration-300">
            {product.name}
          </h2>
          <div className="badge badge-accent badge-sm font-medium">প্রতি কেজি</div>
        </div>

        <div className="flex items-end gap-3 my-4">
          <span className="text-4xl font-extrabold text-neutral tracking-tight">
            ৳{product.price}
          </span>
          <div className={`flex items-center gap-1 text-sm font-medium mb-1 ${isPriceDown ? 'text-success' : 'text-error'}`}>
             {isPriceDown ? <FaArrowDown /> : <FaArrowUp />}
             <span>{isPriceDown ? '২% কমেছে' : '১% বেড়েছে'}</span>
          </div>
        </div>
        
        <div className="divider my-1 opacity-50"></div>
        
        <div className="space-y-3 mt-2">
          <div className="flex items-center gap-3 text-sm text-neutral/80 group-hover:text-neutral transition-colors">
            <div className="p-2 rounded-lg bg-error/10 text-error">
              <FaMapMarkerAlt />
            </div>
            <span className="font-medium">{product.location}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-neutral/80 group-hover:text-neutral transition-colors">
            <div className="p-2 rounded-lg bg-info/10 text-info">
              <FaStore />
            </div>
            <span className="font-medium">{product.shop}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-neutral/80 group-hover:text-neutral transition-colors">
            <div className="p-2 rounded-lg bg-warning/10 text-warning">
              <FaCalendarAlt />
            </div>
            <span className="font-medium">আপডেট: {product.date}</span>
          </div>
        </div>
        
        <div className="card-actions justify-end mt-6">
          <Link 
            to={`/product/${product.id}`} 
            className="btn btn-primary w-full shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 gap-2 font-bold"
          >
            বিস্তারিত দেখুন <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;