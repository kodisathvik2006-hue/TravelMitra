const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
    reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reportedEntityId: { type: mongoose.Schema.Types.ObjectId, required: true },
    entityType: { type: String, enum: ['User', 'Trip', 'Message'], required: true },
    reason: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ['Pending', 'Reviewed', 'Resolved'], default: 'Pending' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);
