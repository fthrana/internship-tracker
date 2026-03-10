const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  description: { type: String },
  location: { type: String },
  duration: { type: String },
  stipend: { type: String },
  deadline: { type: Date },
  skills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
  postedAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Internship', internshipSchema);