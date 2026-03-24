import mongoose from 'mongoose';

const priceHistorySchema = new mongoose.Schema({
  date: { type: String, required: true },
  price: { type: Number, required: true },
  govtPrice: { type: Number, required: true }
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  govtPrice: { type: Number, required: true },
  location: { type: String, required: true },
  area: { type: String, required: false },
  shop: { type: String, required: true },
  date: { type: String, required: true },
  priceHistory: [priceHistorySchema]
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema, 'Products');

export default Product;
