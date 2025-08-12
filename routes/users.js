const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Book = require('../models/Book');

const router = express.Router();

// Get profile
router.get('/me', auth, async (req, res) => {
  const user = req.user;
  res.json({ id: user._id, name: user.name, email: user.email });
});

// Get favorites (full book objects)
router.get('/me/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'favorites',
      populate: { path: 'createdBy', select: 'name email' }
    });
    res.json(user.favorites || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao obter favoritos' });
  }
});

module.exports = router;
