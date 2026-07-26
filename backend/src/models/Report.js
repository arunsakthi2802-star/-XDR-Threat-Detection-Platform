const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  reportType: { type: String, enum: ['Daily', 'Weekly', 'Monthly', 'Executive', 'Threat', 'Incident'], required: true },
  format: { type: String, enum: ['PDF', 'Excel', 'CSV'], required: true },
  generatedBy: { type: String, required: true },
  fileUrl: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);
