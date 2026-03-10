const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');
const Company = require('../models/Company');
const Skill = require('../models/Skill');

// Admin middleware
function isAdmin(req, res, next) {
  if (req.session.user && req.session.user.isAdmin) return next();
  res.redirect('/auth/login');
}

// Admin dashboard
router.get('/', isAdmin, async (req, res) => {
  const internships = await Internship.find().populate('company').populate('skills');
  const companies = await Company.find();
  res.render('admin/dashboard', { internships, companies });
});

// Add internship page
router.get('/add-internship', isAdmin, async (req, res) => {
  const companies = await Company.find();
  const skills = await Skill.find();
  res.render('admin/add-internship', { companies, skills });
});

// Handle add internship
router.post('/add-internship', isAdmin, async (req, res) => {
  const { title, company, description, location, duration, stipend, deadline, skills } = req.body;
  await Internship.create({
    title, company, description, location, duration, stipend,
    deadline: new Date(deadline),
    skills: Array.isArray(skills) ? skills : [skills]
  });
  res.redirect('/admin');
});

// Add company page
router.get('/add-company', isAdmin, async (req, res) => {
  res.render('admin/add-company');
});

// Handle add company
router.post('/add-company', isAdmin, async (req, res) => {
  const { name, industry, website, location, description } = req.body;
  await Company.create({ name, industry, website, location, description });
  res.redirect('/admin');
});

// Delete internship
router.post('/delete-internship/:id', isAdmin, async (req, res) => {
  await Internship.findByIdAndDelete(req.params.id);
  res.redirect('/admin');
});

module.exports = router;