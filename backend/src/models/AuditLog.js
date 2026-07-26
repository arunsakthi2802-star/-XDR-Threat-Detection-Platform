const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  userName: { type: String, required: true },
  userRole: { type: String, required: true },
  action: { type: String, required: true },
  targetModule: { type: String, required: true },
  ipAddress: { type: String, required: true },
  userAgent: { type: String },
  status: { type: String, enum: ['Success', 'Failed', 'Unauthorized'], default: 'Success' },
  details: { type: String },
  timestamp: { type: Date, default: Date.now }
});

auditLogSchema.index({ timestamp: -1, userEmail: 1, action: 1 });

module.exports = mongoose.model('AuditLog', auditLogSchema);
