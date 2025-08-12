const express = require('express');
const Book = require('../models/Book');
const auth = require('../middleware/auth');

const router = express.Router();

// List all books (public) with simple pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);
    const skip = (page - 1) * limit;
    const books = await Book.find().skip(skip).limit(limit).populate('createdBy', 'name email');
    res.json({ page, limit, data: books });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar livros' });
  }
});

// Get book by id
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('createdBy', 'name email');
    if (!book) return res.status(404).json({ error: 'Livro não encontrado' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao obter livro' });
  }
});

// Create book (authenticated)
router.post('/', auth, async (req, res) => {
  try {
    const { title, author, description } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });
    const book = new Book({ title, author, description, createdBy: req.user._id });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar livro' });
  }
});

// Update book (authenticated, any authenticated user can update—adjust as needed)
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, author, description } = req.body;
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Livro não encontrado' });
    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;
    if (description !== undefined) book.description = description;
    await book.save();
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar livro' });
  }
});

// Delete book
router.delete('/:id', auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Livro não encontrado' });
    await book.deleteOne();
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar livro' });
  }
});

// Toggle favorite by current user
router.post('/:id/favoritegio', auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Livro não encontrado' });
    const userId = req.user._id;
    const idx = book.favoritedBy.findIndex(id => id.toString() === userId.toString());
    if (idx === -1) {
      book.favoritedBy.push(userId);
    } else {
      book.favoritedBy.splice(idx, 1);
    }
    await book.save();
    // Also keep user's favorites in sync (basic)
    const User = require('../models/User');
    const user = await User.findById(userId);
    const uidx = user.favorites.findIndex(id => id.toString() === book._id.toString());
    if (uidx === -1) user.favorites.push(book._id);
    else user.favorites.splice(uidx, 1);
    await user.save();

    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao favoritar livro' });
  }
});

module.exports = router;
