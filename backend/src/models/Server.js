const mongoose = require('mongoose');

const serverSchema = new mongoose.Schema({
  assetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset', required: true },
  serverRole: { type: String, required: true },
  uptime: { type: String, default: '99.9%' },
  openPorts: [{ port: Number, service: String, protocol: String }],
  activeConnections: { type: Number, default: 0 },
  failedLogins: { type: Number, default: 0 },
  cpuLoadHistory: [{ timestamp: Date, value: Number }],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Server', serverSchema);
