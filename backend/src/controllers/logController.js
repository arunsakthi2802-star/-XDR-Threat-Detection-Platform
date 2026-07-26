const Log = require('../models/Log');
const threatDetectionEngine = require('../services/threatDetectionEngine');

exports.getLogs = async (req, res) => {
  try {
    const { source, severity, search, limit = 50 } = req.query;
    const query = {};

    if (source) query.source = source;
    if (severity) query.severity = severity;
    if (search) {
      query.$or = [
        { rawLog: { $regex: search, $options: 'i' } },
        { 'normalizedJson.user': { $regex: search, $options: 'i' } },
        { 'normalizedJson.host': { $regex: search, $options: 'i' } }
      ];
    }

    const logs = await Log.find(query).sort({ timestamp: -1 }).limit(Number(limit));
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.ingestLog = async (req, res) => {
  try {
    const io = req.app.get('io');
    const result = await threatDetectionEngine.processLog(req.body, io);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
