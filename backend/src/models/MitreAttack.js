const mongoose = require('mongoose');

const mitreAttackSchema = new mongoose.Schema({
  tacticId: { type: String, required: true }, // e.g. TA0001
  tacticName: { type: String, required: true }, // Initial Access, Execution, Persistence, etc.
  techniqueId: { type: String, required: true, unique: true }, // e.g. T1059
  techniqueName: { type: String, required: true }, // Command and Scripting Interpreter
  description: { type: String },
  detectionRulesCount: { type: Number, default: 1 },
  activeThreatCount: { type: Number, default: 0 }
});

module.exports = mongoose.model('MitreAttack', mitreAttackSchema);
