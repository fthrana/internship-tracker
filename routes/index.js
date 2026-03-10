const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');
require('../models/Company');
require('../models/Skill');

router.get('/', async (req, res) => {
  const internships = await Internship.find({ isActive: true })
    .populate('company')
    .populate('skills')
    .limit(6);
  res.render('index', { internships });
});

module.exports = router;