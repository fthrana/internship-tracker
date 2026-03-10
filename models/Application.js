const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
  status: {
    type: String,
    enum: ['Applied', 'Under Review', 'Interview Scheduled', 'Selected', 'Rejected'],
    default: 'Applied'
  },
  appliedAt: { type: Date, default: Date.now },
  notes: { type: String }
});

module.exports = mongoose.model('Application', applicationSchema);