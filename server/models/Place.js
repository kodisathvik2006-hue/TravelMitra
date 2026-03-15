const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  stateCode: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  attractions: [{ type: String }],
  bestTimeToVisit: { type: String },
  type: { type: String }, // e.g., 'Historical', 'Nature'
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Place', PlaceSchema);
