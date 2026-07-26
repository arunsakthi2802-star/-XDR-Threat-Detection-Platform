const mongoose = require('mongoose');

const firewallSchema = new mongoose.Schema({
  assetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset', required: true },
  vendor: { type: String, enum: ['Cisco', 'Fortinet', 'Palo Alto', 'pfSense', 'Generic'], default: 'Fortinet' },
  activeRulesCount: { type: Number, default: 120 },
  blockedPackets24h: { type: Number, default: 45210 },
  allowedPackets24h: { type: Number, default: 1845000 },
  threatsBlocked: { type: Number, default: 340 },
  vpnSessionsActive: { type: Number, default: 14 },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Firewall', firewallSchema);
