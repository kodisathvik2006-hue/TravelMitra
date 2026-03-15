const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    destination: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    budget: { type: Number, required: true },
    maxTravelers: { type: Number, required: true },
    currentTravelers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    interests: [{ type: String }],
    description: { type: String, required: true },
    status: { type: String, enum: ['Open', 'Closed', 'Completed'], default: 'Open' },
    imageUrl: { type: String },
    verificationToken: { type: String }, // For QR code verification
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Trip', TripSchema);
