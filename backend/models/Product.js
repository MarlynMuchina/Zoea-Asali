const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Bee Hives', 'Hive Accessories', 'Honey Products', 'Special Offers'], required: true },
  description: String,
  price: { type: Number, required: true },
  unit: String,
  stock: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);