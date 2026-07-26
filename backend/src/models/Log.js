const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  source: { 
    type: String, 
    enum: ['Windows', 'Linux', 'Ubuntu', 'Kali', 'macOS', 'Cisco', 'Fortinet', 'Palo Alto', 'Syslog', 'Apache', 'Nginx', 'SSH', 'VPN', 'AWS', 'Azure', 'GCP'],
    required: true 
  },
  severity: { type: String, enum: ['Critical', 'High', 'Medium', 'Low', 'Info'], default: 'Info' },
  eventCategory: { type: String, required: true }, // e.g. Authentication, Process Creation, Network Flow, Malware
  rawLog: { type: String, required: true },
  normalizedJson: {
    timestamp: Date,
    sourceIp: String,
    destinationIp: String,
    sourcePort: Number,
    destinationPort: Number,
    user: String,
    host: String,
    processName: String,
    hash: String,
    action: String,
    protocol: String
  },
  assetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
  isThreatDetected: { type: Boolean, default: false },
  matchedRules: [{ type: String }],
  timestamp: { type: Date, default: Date.now }
});

logSchema.index({ timestamp: -1, severity: 1, source: 1 });

module.exports = mongoose.model('Log', logSchema);
