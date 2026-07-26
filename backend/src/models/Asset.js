const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['Server', 'Endpoint', 'Laptop', 'Cloud System', 'Firewall', 'Switch', 'Router', 'Printer', 'IoT Device'],
    required: true 
  },
  ipAddress: { type: String, required: true },
  macAddress: { type: String, required: true },
  os: { type: String, required: true },
  installedSoftware: [{ type: String }],
  owner: { type: String, required: true },
  riskLevel: { type: String, enum: ['Critical', 'High', 'Medium', 'Low'], default: 'Low' },
  riskScore: { type: Number, default: 10 },
  status: { type: String, enum: ['Online', 'Offline', 'Compromised', 'Maintenance'], default: 'Online' },
  agentInstalled: { type: Boolean, default: true },
  lastSeen: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Asset', assetSchema);
