import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bazar_monitoring';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected successfully'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Routes

// @route   GET /api/status
// @desc    Test basic server connection
app.get('/api/status', (req, res) => {
  res.json({ status: 'Online', message: 'Bazar Monitoring System API is running.' });
});

// @route   GET /api/products
// @desc    Get all products, optionally filter by query and location
app.get('/api/products', async (req, res) => {
  try {
    const { search, location } = req.query;
    
    let query = {};
    
    if (search) {
      // Basic text search using regex
      query.name = { $regex: search, $options: 'i' };
    }
    
    if (location && location !== 'সব বাজার') {
      query.location = location;
    }
    
    const products = await Product.find(query).sort({ updatedAt: -1 });
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   GET /api/products/:id
// @desc    Get a single product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product details:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   GET /api/stats
// @desc    Get dashboard statistics
app.get('/api/stats', async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const uniqueLocations = await Product.distinct('location');
    
    // Simulate other metrics for now
    res.json({
      totalProducts,
      totalMarkets: uniqueLocations.length,
      todayUpdates: Math.floor(totalProducts * 0.8), // Mock logic
      districtsCovered: 8 // static
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
