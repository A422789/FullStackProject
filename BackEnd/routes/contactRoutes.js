const express = require('express');
const router = express.Router();
const { 
  submitContactMessage, 
  getMessages, 
  deleteMessage, 
  updateMessageStatus, 
  replyToMessage 
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public route to submit a message
router.post('/', submitContactMessage);

// Protected Admin routes
router.get('/', protect, authorize('admin'), getMessages);
router.delete('/:id', protect, authorize('admin'), deleteMessage);
router.put('/:id/status', protect, authorize('admin'), updateMessageStatus);
router.post('/:id/reply', protect, authorize('admin'), replyToMessage);

module.exports = router;
