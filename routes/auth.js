const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Show Register Page
router.get('/register', (req, res) => res.render('auth/register'));

// Handle Register
router.post('/register', async (req, res) => {
  const { name, email, password, college, degree } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed, college, degree });
  res.redirect('/auth/login');
});

// Show Login Page
router.get('/login', (req, res) => res.render('auth/login'));

// Handle Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.render('auth/login', { error: 'User not found' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.render('auth/login', { error: 'Wrong password' });
  req.session.user = {
    id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin
  };
  res.redirect('/');
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;