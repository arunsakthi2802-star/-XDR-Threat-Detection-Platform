const mongoose = require('mongoose');

const endpointSchema = new mongoose.Schema({
  assetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset', required: true },
  hostname: { type: String, required: true },
  cpuUsage: { type: Number, default: 0 },
  ramUsage: { type: Number, default: 0 },
  diskUsage: { type: Number, default: 0 },
  activeProcesses: [{ name: String, pid: Number, cpu: Number, ram: Number, path: String, isSuspicious: Boolean }],
  activeServices: [{ name: String, status: String }],
  connectedUSBs: [{ deviceName: String, vendorId: String, connectedAt: Date }],
  registryChanges: [{ key: String, oldValue: String, newValue: String, timestamp: Date }],
  startupPrograms: [{ name: String, command: String }],
  malwareAlerts: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Endpoint', endpointSchema);
