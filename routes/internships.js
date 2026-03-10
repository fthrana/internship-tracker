const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');

// List all internships
router.get('/', async (req, res) => {
  const internships = await Internship.find({ isActive: true })
    .populate('company').populate('skills');
  res.render('internships/list', { internships });
});

// View single internship
router.get('/:id', async (req, res) => {
  const internship = await Internship.findById(req.params.id)
    .populate('company').populate('skills');
  res.render('internships/detail', { internship });
});

module.exports = router;