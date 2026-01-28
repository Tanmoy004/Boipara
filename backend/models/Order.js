const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
    quantity: Number,
    price: Number,
    book: Object
  }],
  total: { type: Number, required: true },
  subtotal: Number,
  shipping: Number,
  status: { 
    type: String, 
    enum: ['new', 'accepted', 'packed', 'shipped', 'rejected', 'delivered', 'pending', 'processing', 'cancelled'],
    default: 'new'
  },
  orderType: { type: String, enum: ['customer', 'seller_buyback'], default: 'customer' },
  shippingAddress: String,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  paymentMethod: String,
  trackingNumber: String
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);