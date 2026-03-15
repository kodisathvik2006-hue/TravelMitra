const mongoose = require('mongoose');

const StateSchema = new mongoose.Schema({
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true }, // e.g., 'MH', 'DL'
    description: { type: String },
    imageUrl: { type: String },
    popularPlaces: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Place' }]
});

module.exports = mongoose.model('State', StateSchema);