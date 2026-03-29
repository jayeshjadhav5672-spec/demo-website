const express = require('express');
const router = express.Router();
const ContactInfo = require('../models/ContactInfo');

// GET /api/contact — returns the contact info
router.get('/', async (req, res) => {
  try {
    const contact = await ContactInfo.findOne();
    if (!contact) {
      return res.status(404).json({ message: 'Contact info not found' });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
