const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  initials: { type: String, required: true },
  name: { type: String, required: true },
  stars: { type: Number, required: true, min: 1, max: 5 },
  text: { type: String, required: true },
  source: { type: String, default: 'Google' }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
