const mongoose = require('mongoose');

const contactInfoSchema = new mongoose.Schema({
  cafeName: { type: String, required: true },
  address: { type: String, required: true },
  phones: [{ type: String }],
  email: { type: String, required: true },
  hours: { type: String, required: true },
  links: {
    zomato: { type: String, default: '#' },
    swiggy: { type: String, default: '#' },
    whatsapp: { type: String, default: '#' }
  }
}, { timestamps: true });

module.exports = mongoose.model('ContactInfo', contactInfoSchema);
