const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { auth, permit } = require('../middleware/auth');

// Place order from cart
router.post('/', auth, async (req, res) => {
  const cart = await Cart.findOne({ buyerId: req.user.id });
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });
  const totalAmount = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = new Order({
    buyerId: req.user.id,
    items: cart.items,
    totalAmount,
    status: 'pending'
  });
  await order.save();
  cart.items = [];
  await cart.save();
  res.status(201).json(order);
});

// Get orders
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      // Admin: get all orders
      const orders = await Order.find({}).populate('buyerId', 'name email');
      return res.json(orders);
    }
    // Buyer: get own orders
    const orders = await Order.find({ buyerId: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update order status (Admin only)
router.put('/:id/status', auth, permit('admin'), async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'confirmed', 'shipped', 'delivered'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id, 
      { status }, 
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
