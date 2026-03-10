const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: { type: String },
  website: { type: String },
  location: { type: String },
  description: { type: String },
  logoUrl: { type: String }
});

module.exports = mongoose.model('Company', companySchema);