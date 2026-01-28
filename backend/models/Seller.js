const mongoose = require('mongoose');

const sellerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'seller', 'admin'], default: 'seller' },
  phone: String,
  location: String,
  storeName: String,
  storeAddress: String,
  yearsInBusiness: Number,
  specialties: String,
  isActive: { type: Boolean, default: true },
  businessDetails: {
    gst: String,
    businessRegistration: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Seller', sellerSchema);