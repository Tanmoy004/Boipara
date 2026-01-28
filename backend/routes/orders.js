const express = require('express');
const { auth } = require('../middleware/auth');
const Order = require('../models/Order');
const Book = require('../models/Book');
const router = express.Router();

// Create order
router.post('/', auth, async (req, res) => {
  try {
    const { items, total, shippingAddress, paymentMethod } = req.body;
    
    // Generate unique order ID
    const orderId = `ORD-${Date.now()}${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    
    // Update stock for each item
    for (const item of items) {
      await Book.findByIdAndUpdate(
        item.bookId,
        { $inc: { stock: -item.quantity } }
      );
    }
    
    const order = new Order({
      orderId,
      userId: req.user._id,
      items,
      total,
      shippingAddress,
      paymentMethod,
      customerName: req.user.name,
      customerEmail: req.user.email,
      customerPhone: req.user.phone
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user orders
router.get('/user', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all orders (admin)
router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;