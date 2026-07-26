const mongoose = require('mongoose');

const threatSchema = new mongoose.Schema({
  name: { type: String, required: true },
  threatType: { type: String, required: true }, // Malware, Ransomware, APT, Exploit Kit, Phishing
  riskScore: { type: Number, required: true, min: 0, max: 100 },
  affectedAssetsCount: { type: Number, default: 1 },
  mitreTactic: { type: String },
  mitreTechnique: { type: String },
  description: { type: String },
  remediationSteps: [{ type: String }],
  firstDetected: { type: Date, default: Date.now },
  status: { type: String, enum: ['Active', 'Contained', 'Mitigated'], default: 'Active' }
});

module.exports = mongoose.model('Threat', threatSchema);
