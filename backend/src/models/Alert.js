const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  severity: { type: String, enum: ['Critical', 'High', 'Medium', 'Low'], required: true },
  status: { type: String, enum: ['New', 'Acknowledged', 'In Progress', 'False Positive', 'Closed'], default: 'New' },
  category: { type: String, required: true }, // e.g. Ransomware, Credential Dumping, Port Scan, Brute Force
  sourceAssetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
  sourceAssetHost: { type: String },
  sourceIp: { type: String },
  targetIp: { type: String },
  mitreTechniqueId: { type: String },
  mitreTactic: { type: String },
  assignedAnalyst: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignedAnalystName: { type: String, default: 'Unassigned' },
  slaHoursRemaining: { type: Number, default: 2 },
  timeline: [{
    action: String,
    actor: String,
    timestamp: { type: Date, default: Date.now },
    notes: String
  }],
  matchedRule: { type: String },
  iocValue: { type: String },
  createdAt: { type: Date, default: Date.now }
});

alertSchema.index({ createdAt: -1, severity: 1, status: 1 });

module.exports = mongoose.model('Alert', alertSchema);
