import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bazar_monitoring';

const seedProducts = [
  {
    name: 'চাল (মিনিকেট)',
    price: 60,
    govtPrice: 60,
    location: 'কাওরান বাজার',
    area: 'তেজগাঁও',
    shop: 'মেসার্স রহিম স্টোর (১০ নং দোকান)',
    date: '১৫ জানুয়ারি, ২০২৬ (সকাল ১০:৩০)',
    priceHistory: [
      { date: '১ জানু', price: 65, govtPrice: 60 },
      { date: '৩ জানু', price: 64, govtPrice: 60 },
      { date: '৫ জানু', price: 62, govtPrice: 60 },
      { date: '৭ জানু', price: 66, govtPrice: 60 },
      { date: '১০ জানু', price: 68, govtPrice: 60 },
      { date: '১২ জানু', price: 65, govtPrice: 60 },
      { date: '১৫ জানু', price: 60, govtPrice: 60 }
    ]
  },
  {
    name: 'ডাল (মসুর)',
    price: 120,
    govtPrice: 110,
    location: 'মিরপুর-১',
    area: 'মিরপুর',
    shop: 'ভাই ভাই স্টোর (৫ নং দোকান)',
    date: '১৫ জানুয়ারি, ২০২৬ (সকাল ১১:০০)',
    priceHistory: [
      { date: '১ জানু', price: 115, govtPrice: 110 },
      { date: '৫ জানু', price: 118, govtPrice: 110 },
      { date: '১০ জানু', price: 125, govtPrice: 110 },
      { date: '১৫ জানু', price: 120, govtPrice: 110 }
    ]
  },
  {
    name: 'আলু',
    price: 35,
    govtPrice: 30,
    location: 'শ্যামবাজার',
    area: 'পুরান ঢাকা',
    shop: 'মোল্লা ট্রেডার্স (১২ নং দোকান)',
    date: '১৪ জানুয়ারি, ২০২৬ (বিকাল ৩:০০)',
    priceHistory: [
      { date: '১ জানু', price: 40, govtPrice: 30 },
      { date: '৫ জানু', price: 38, govtPrice: 30 },
      { date: '১০ জানু', price: 36, govtPrice: 30 },
      { date: '১৪ জানু', price: 35, govtPrice: 30 }
    ]
  },
  {
    name: 'পেঁয়াজ',
    price: 45,
    govtPrice: 40,
    location: 'কাওরান বাজার',
    area: 'তেজগাঁও',
    shop: 'সততা ট্রেডার্স (৮ নং দোকান)',
    date: '১৪ জানুয়ারি, ২০২৬ (বিকাল ৪:৩০)',
    priceHistory: [
      { date: '১ জানু', price: 50, govtPrice: 40 },
      { date: '৫ জানু', price: 48, govtPrice: 40 },
      { date: '১০ জানু', price: 46, govtPrice: 40 },
      { date: '১৪ জানু', price: 45, govtPrice: 40 }
    ]
  },
  {
    name: 'ডিম (প্রতি ডজন)',
    price: 130,
    govtPrice: 125,
    location: 'মিরপুর-১০',
    area: 'মিরপুর',
    shop: 'আমান পোল্ট্রি (১৫ নং দোকান)',
    date: '১৫ জানুয়ারি, ২০২৬ (সকাল ৯:০০)',
    priceHistory: [
      { date: '১ জানু', price: 140, govtPrice: 125 },
      { date: '৫ জানু', price: 135, govtPrice: 125 },
      { date: '১০ জানু', price: 132, govtPrice: 125 },
      { date: '১৫ জানু', price: 130, govtPrice: 125 }
    ]
  },
  {
    name: 'মাছ (রুই)',
    price: 350,
    govtPrice: 320,
    location: 'যাত্রাবাড়ী আড়ৎ',
    area: 'যাত্রাবাড়ী',
    shop: 'মৎস্য বিতান (২০ নং দোকান)',
    date: '১৫ জানুয়ারি, ২০২৬ (ভোর ৬:৩০)',
    priceHistory: [
      { date: '১ জানু', price: 380, govtPrice: 320 },
      { date: '৫ জানু', price: 360, govtPrice: 320 },
      { date: '১০ জানু', price: 355, govtPrice: 320 },
      { date: '১৫ জানু', price: 350, govtPrice: 320 }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected for Seeding');

    // Clear existing data
    await Product.deleteMany();
    console.log('🗑️ Existing products cleared');

    // Insert mock data
    await Product.insertMany(seedProducts);
    console.log('🌱 Mock data seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedDB();
