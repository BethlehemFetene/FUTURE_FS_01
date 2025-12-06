const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple notification system - no email setup needed

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // Save to file and log
  const contactData = {
    name,
    email,
    message,
    timestamp: new Date().toISOString(),
    id: Date.now()
  };

  // Save to contacts.json
  const contactsFile = path.join(__dirname, 'contacts.json');
  let contacts = [];
  try {
    const data = fs.readFileSync(contactsFile, 'utf8');
    contacts = JSON.parse(data);
  } catch (err) {
    contacts = [];
  }
  contacts.unshift(contactData); // Add to beginning
  fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

  console.log('\n🔔 NEW MESSAGE RECEIVED! 🔔');
  console.log('================================');
  console.log(`👤 Name: ${name}`);
  console.log(`📧 Email: ${email}`);
  console.log(`💬 Message: ${message}`);
  console.log(`⏰ Time: ${new Date().toLocaleString()}`);
  console.log('================================\n');
  console.log('💡 TIP: Check your contacts.json file for all messages!');
  console.log('📁 File location: backend/contacts.json\n');

  res.status(200).json({ message: 'Message received successfully!' });
});

// Get all contacts (admin endpoint)
app.get('/api/contacts', (req, res) => {
  try {
    const contactsFile = path.join(__dirname, 'contacts.json');
    const data = fs.readFileSync(contactsFile, 'utf8');
    const contacts = JSON.parse(data);
    res.json(contacts);
  } catch (err) {
    res.json([]);
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});