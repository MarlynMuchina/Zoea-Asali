const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');

// Get cart for user
router.get('/', auth, async (req, res) => {
  const cart = await Cart.findOne({ buyerId: req.user.id });
  res.json(cart || { items: [] });
});

// Add item to cart
router.post('/add', auth, async (req, res) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  let cart = await Cart.findOne({ buyerId: req.user.id });
  if (!cart) cart = new Cart({ buyerId: req.user.id, items: [] });
  const idx = cart.items.findIndex(i => i.productId.equals(productId));
  if (idx > -1) {
    cart.items[idx].quantity += quantity;
  } else {
    cart.items.push({ productId, name: product.name, quantity, price: product.price });
  }
  await cart.save();
  res.json(cart);
});

// Remove item from cart
router.post('/remove', auth, async (req, res) => {
  const { productId } = req.body;
  let cart = await Cart.findOne({ buyerId: req.user.id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  cart.items = cart.items.filter(i => !i.productId.equals(productId));
  await cart.save();
  res.json(cart);
});

module.exports = router;
