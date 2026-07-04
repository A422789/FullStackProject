const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Message = require('../models/Message');
const { messages } = require('./seedData');

// Load env vars
dotenv.config({ path: '../.env' });

const seedMessages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    // Delete existing messages to start fresh
    await Message.deleteMany();
    console.log('Existing messages cleared.');

    // Insert seeded messages
    await Message.insertMany(messages);
    console.log('Messages imported successfully.');

    process.exit();
  } catch (error) {
    console.error('Error seeding messages:', error);
    process.exit(1);
  }
};

seedMessages();
