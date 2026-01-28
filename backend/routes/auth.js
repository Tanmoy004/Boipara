const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Seller = require('../models/Seller');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, phone, location, storeName } = req.body;
    
    const existingSeller = await Seller.findOne({ email });
    if (existingSeller) {
      return res.status(400).json({ message: 'Seller already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const seller = new Seller({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      location,
      storeName
    });

    await seller.save();
    
    const token = jwt.sign({ id: seller._id }, process.env.JWT_SECRET);
    
    res.status(201).json({
      token,
      seller: {
        id: seller._id,
        name: seller.name,
        email: seller.email,
        role: seller.role,
        storeName: seller.storeName
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const seller = await Seller.findOne({ email });
    if (!seller) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, seller.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: seller._id }, process.env.JWT_SECRET);
    
    res.json({
      token,
      seller: {
        id: seller._id,
        name: seller.name,
        email: seller.email,
        role: seller.role,
        storeName: seller.storeName
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;