const express = require('express');
const router = express.Router();
const Application = require('../models/Application');

function isAuth(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/auth/login');
}

router.get('/my', isAuth, async (req, res) => {
  const apps = await Application.find({ user: req.session.user.id })
    .populate({ path: 'internship', populate: { path: 'company' } });
  res.render('applications/my', { apps });
});

router.post('/apply/:internshipId', isAuth, async (req, res) => {
  const existing = await Application.findOne({
    user: req.session.user.id,
    internship: req.params.internshipId
  });
  if (!existing) {
    await Application.create({
      user: req.session.user.id,
      internship: req.params.internshipId
    });
  }
  res.redirect('/applications/my');
});

module.exports = router;