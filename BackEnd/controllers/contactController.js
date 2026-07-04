const Message = require('../models/Message');
const { sendContactEmail, sendReplyEmail } = require('../utils/mailer');

// @desc    Submit a contact form message
// @route   POST /api/contact
// @access  Public
exports.submitContactMessage = async (req, res) => {
  try {
    const { fullName, email, services, budgetRange, phone, company, message } = req.body;

    // 1. Send Email Notification
    // We try to send the email first. If it fails, we just log the error and continue to save to the DB.
    try {
      await sendContactEmail({ fullName, email, phone, company, services, budgetRange, message });
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError.message);
    }

    // 2. Save to Database
    // Only happens if the email was sent successfully
    const newMessage = await Message.create({
      fullName,
      email,
      services,
      budgetRange,
      phone,
      company,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Message sent and saved successfully',
      data: newMessage,
    });

  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all messages
// @route   GET /api/contact
// @access  Private (Admin only)
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Delete a message
// @route   DELETE /api/contact/:id
// @access  Private (Admin only)
exports.deleteMessage = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    
    await message.deleteOne();
    res.status(200).json({ success: true, message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Update message status (e.g., mark as read)
// @route   PUT /api/contact/:id/status
// @access  Private (Admin only)
exports.updateMessageStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['unread', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }

    res.status(200).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Reply to a message
// @route   POST /api/contact/:id/reply
// @access  Private (Admin only)
exports.replyToMessage = async (req, res) => {
  try {
    const { replyText, subject } = req.body;
    if (!replyText) {
      return res.status(400).json({ success: false, message: 'Reply text is required' });
    }

    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }

    // Send reply email
    await sendReplyEmail({
      toEmail: message.email,
      subject: subject || `Regarding your inquiry about ${message.services || 'services'}`,
      replyText,
      originalMessage: message
    });

    // Update message status to replied
    message.status = 'replied';
    await message.save();

    res.status(200).json({ success: true, message: 'Reply sent successfully', data: message });
  } catch (error) {
    console.error('Reply error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
