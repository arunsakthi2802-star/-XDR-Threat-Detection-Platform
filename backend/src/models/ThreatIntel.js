const mongoose = require('mongoose');

const threatIntelSchema = new mongoose.Schema({
  iocValue: { type: String, required: true, unique: true },
  iocType: { type: String, enum: ['IP', 'Domain', 'MD5', 'SHA256', 'URL'], required: true },
  threatCategory: { type: String, required: true },
  reputationScore: { type: Number, required: true }, // 0 to 100 (100 = malicious)
  source: { type: String, enum: ['MISP', 'VirusTotal', 'AbuseIPDB', 'AlienVault OTX', 'OpenCTI', 'Internal'], default: 'VirusTotal' },
  country: { type: String },
  isp: { type: String },
  malwareFamily: { type: String },
  references: [{ type: String }],
  lastCheckedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ThreatIntel', threatIntelSchema);
