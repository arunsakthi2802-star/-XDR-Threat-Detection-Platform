const mongoose = require('mongoose');

const iocSchema = new mongoose.Schema({
  value: { type: String, required: true, unique: true },
  type: { type: String, enum: ['IPv4', 'Domain', 'MD5', 'SHA256', 'URL'], required: true },
  severity: { type: String, enum: ['Critical', 'High', 'Medium', 'Low'], default: 'High' },
  description: { type: String },
  threatActor: { type: String, default: 'Unknown' },
  matchesCount: { type: Number, default: 0 },
  firstSeen: { type: Date, default: Date.now },
  lastSeen: { type: Date, default: Date.now }
});

module.exports = mongoose.model('IOC', iocSchema);
