const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please add a full name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email',
    ],
  },
  services: {
    type: String,
    // We will expand on this later as requested by the user
  },
  budgetRange: {
    type: String,
  },
  phone: {
    type: String,
  },
  company: {
    type: String,
  },
  message: {
    type: String,
    required: [true, 'Please add a message'],
  },
  status: {
    type: String,
    enum: ['unread', 'read', 'replied'],
    default: 'unread',
  },
}, {
  timestamps: true // This will automatically add createdAt and updatedAt
});

module.exports = mongoose.model('Message', messageSchema);
