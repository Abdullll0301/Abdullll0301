const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  ticketType: {
    type: String,
    enum: ['Regular', 'VIP', 'Table for 4'],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  ticketNumber: {
    type: String,
    required: true,
    unique: true,
  },
  qrCode: {
    type: String, // URL or base64 string of the QR code
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Ticket', TicketSchema);
