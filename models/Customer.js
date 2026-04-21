const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  service: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['lead', 'interested', 'negotiation', 'closed', 'not-interested'], 
    default: 'lead' 
  },
  nextFollowup: { type: String }, // Stored as YYYY-MM-DD
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Customer', CustomerSchema);