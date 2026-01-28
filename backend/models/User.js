const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'seller', 'admin'], default: 'customer' },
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

module.exports = mongoose.model('User', userSchema);