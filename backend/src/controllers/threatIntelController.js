const ThreatIntel = require('../models/ThreatIntel');
const threatIntelService = require('../services/threatIntelService');

exports.lookupIOC = async (req, res) => {
  try {
    const { value, type } = req.body;
    if (!value) return res.status(400).json({ message: 'IOC value is required' });

    const intel = await threatIntelService.lookupIOC(value, type);
    res.json(intel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllIntel = async (req, res) => {
  try {
    const intelList = await ThreatIntel.find().sort({ lastCheckedAt: -1 }).limit(50);
    res.json(intelList);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
