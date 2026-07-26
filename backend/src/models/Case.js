const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
  caseId: { type: String, required: true, unique: true },
  incidentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Incident', required: true },
  leadInvestigator: { type: String, required: true },
  summary: { type: String, required: true },
  comments: [{
    user: String,
    comment: String,
    timestamp: { type: Date, default: Date.now }
  }],
  status: { type: String, enum: ['Active', 'Under Review', 'Closed'], default: 'Active' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Case', caseSchema);
