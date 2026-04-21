const mongoose = require('mongoose');

const CommunicationSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  customerName: { type: String, required: true },
  type: { type: String, enum: ['call', 'whatsapp', 'email'], required: true },
  direction: { type: String, enum: ['inbound', 'outbound'], required: true },
  date: { type: Date, default: Date.now },
  // Optional fields depending on the type of communication
  duration: { type: String }, // For calls
  notes: { type: String }, // For calls
  message: { type: String }, // For WhatsApp/Email
  subject: { type: String } // For Email
});

module.exports = mongoose.model('Communication', CommunicationSchema);