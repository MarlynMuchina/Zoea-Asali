// Seed script to populate products in MongoDB
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
const products = require('./products');
const users = require('./users');

require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zoea_asali';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    await User.deleteMany({});
    const createdUsers = await User.insertMany(users);
    // Assign sellerId to products (alternate between sellers)
    const sellerIds = createdUsers.filter(u => u.role === 'seller').map(u => u._id);
    let sellerIdx = 0;
    const productsWithSeller = products.map(p => {
      p.sellerId = sellerIds[sellerIdx % sellerIds.length];
      sellerIdx++;
      return p;
    });
    await Product.deleteMany({});
    await Product.insertMany(productsWithSeller);
    console.log('Users and products seeded!');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });
