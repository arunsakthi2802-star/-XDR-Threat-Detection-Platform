const Alert = require('../models/Alert');
const AuditLog = require('../models/AuditLog');

exports.getAlerts = async (req, res) => {
  try {
    const { severity, status } = req.query;
    const query = {};
    if (severity) query.severity = severity;
    if (status) query.status = status;

    const alerts = await Alert.find(query).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAlertStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const alert = await Alert.findById(req.params.id);

    if (!alert) return res.status(404).json({ message: 'Alert not found' });

    alert.status = status;
    alert.timeline.push({
      action: `Status changed to ${status}`,
      actor: req.user ? req.user.name : 'SOC Analyst',
      timestamp: new Date(),
      notes: note || ''
    });

    await alert.save();

    await AuditLog.create({
      userEmail: req.user ? req.user.email : 'analyst@xdr.sec',
      userName: req.user ? req.user.name : 'Analyst',
      userRole: req.user ? req.user.role : 'SOC Analyst',
      action: `UPDATE_ALERT_STATUS_${status.toUpperCase()}`,
      targetModule: 'Alert Management',
      ipAddress: req.ip || '127.0.0.1',
      details: `Alert ${alert._id} updated to ${status}`
    });

    res.json(alert);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
