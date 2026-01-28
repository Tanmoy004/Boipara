const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  isbn: { type: String, required: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  mrp: { type: Number, required: true },
  stock: { type: Number, required: true, default: 0 },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sellerName: String,
  images: [String],
  condition: { type: String, enum: ['new', 'like-new', 'used'], default: 'new' },
  status: { type: String, enum: ['active', 'removed', 'pending'], default: 'active' },
  language: String,
  edition: String,
  publisher: String,
  featured: { type: Boolean, default: false },
  bestseller: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);