const express = require('express');
const { auth, sellerAuth } = require('../middleware/auth');
const Book = require('../models/Book');
const Order = require('../models/Order');
const router = express.Router();

// Get seller dashboard stats
router.get('/dashboard/stats', auth, sellerAuth, async (req, res) => {
  try {
    const sellerId = req.user._id;
    
    const totalBooks = await Book.countDocuments({ sellerId, status: 'active' });
    const totalOrders = await Order.countDocuments({ 
      'items.book.sellerId': sellerId.toString() 
    });
    
    const revenue = await Order.aggregate([
      { $match: { 'items.book.sellerId': sellerId.toString(), status: 'delivered' } },
      { $unwind: '$items' },
      { $match: { 'items.book.sellerId': sellerId.toString() } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$items.price', '$items.quantity'] } } } }
    ]);
    
    const pendingOrders = await Order.countDocuments({ 
      'items.book.sellerId': sellerId.toString(),
      status: { $in: ['new', 'pending'] }
    });
    
    const lowStockBooks = await Book.countDocuments({ sellerId, stock: { $lt: 5 } });

    res.json({
      totalBooks,
      totalOrders,
      totalRevenue: revenue[0]?.total || 0,
      pendingOrders,
      lowStockBooks
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get seller orders
router.get('/orders', auth, sellerAuth, async (req, res) => {
  try {
    const sellerId = req.user._id.toString();
    
    const orders = await Order.find({
      'items.book.sellerId': sellerId
    }).sort({ createdAt: -1 });

    // Filter items to show only seller's books
    const sellerOrders = orders.map(order => ({
      ...order.toObject(),
      items: order.items.filter(item => item.book.sellerId === sellerId)
    }));

    res.json(sellerOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status
router.put('/orders/:orderId/status', auth, sellerAuth, async (req, res) => {
  try {
    const { status, trackingNumber } = req.body;
    
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    
    await order.save();
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;