const express = require('express');
const { auth, sellerAuth } = require('../middleware/auth');
const Book = require('../models/Book');
const router = express.Router();

// Get seller's books
router.get('/seller', auth, sellerAuth, async (req, res) => {
  try {
    const books = await Book.find({ sellerId: req.user._id }).sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add new book
router.post('/', auth, sellerAuth, async (req, res) => {
  try {
    const bookData = {
      ...req.body,
      sellerId: req.user._id,
      sellerName: req.user.storeName || req.user.name
    };
    
    const book = new Book(bookData);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update book
router.put('/:id', auth, sellerAuth, async (req, res) => {
  try {
    const book = await Book.findOne({ _id: req.params.id, sellerId: req.user._id });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    Object.assign(book, req.body);
    await book.save();
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete book
router.delete('/:id', auth, sellerAuth, async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({ _id: req.params.id, sellerId: req.user._id });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all books (public)
router.get('/', async (req, res) => {
  try {
    const books = await Book.find({ status: 'active' }).populate('sellerId', 'name storeName location');
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;