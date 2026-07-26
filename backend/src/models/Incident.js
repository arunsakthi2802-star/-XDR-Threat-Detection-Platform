const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  incidentNumber: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  severity: { type: String, enum: ['Critical', 'High', 'Medium', 'Low'], required: true },
  status: { type: String, enum: ['Open', 'In Progress', 'Contained', 'Eradicated', 'Resolved', 'Closed'], default: 'Open' },
  assignedAnalyst: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignedAnalystName: { type: String, default: 'Unassigned' },
  affectedAssets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Asset' }],
  alertsCount: { type: Number, default: 1 },
  rootCause: { type: String, default: 'Pending Investigation' },
  playbookStatus: { type: String, enum: ['Not Started', 'Running', 'Completed', 'Failed'], default: 'Not Started' },
  playbookExecuted: { type: String },
  evidenceList: [{ fileName: String, fileType: String, uploadedAt: Date, hash: String }],
  timelineEvents: [{
    timestamp: { type: Date, default: Date.now },
    event: String,
    actor: String
  }],
  lessonsLearned: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Incident', incidentSchema);
