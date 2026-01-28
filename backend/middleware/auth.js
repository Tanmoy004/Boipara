const jwt = require('jsonwebtoken');
const Seller = require('../models/Seller');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const seller = await Seller.findById(decoded.id);
    
    if (!seller) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = seller;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const sellerAuth = (req, res, next) => {
  if (req.user.role !== 'seller') {
    return res.status(403).json({ message: 'Access denied. Seller role required.' });
  }
  next();
};

module.exports = { auth, sellerAuth };