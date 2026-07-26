const Incident = require('../models/Incident');
const Case = require('../models/Case');

exports.getIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createIncident = async (req, res) => {
  try {
    const count = await Incident.countDocuments();
    const incidentNumber = `INC-2026-${String(count + 101).padStart(4, '0')}`;

    const newIncident = new Incident({
      incidentNumber,
      ...req.body,
      timelineEvents: [{
        timestamp: new Date(),
        event: 'Incident Case Opened',
        actor: req.user ? req.user.name : 'SOC Manager'
      }]
    });

    await newIncident.save();

    // Create accompanying Case
    const newCase = new Case({
      caseId: `CASE-${incidentNumber}`,
      incidentId: newIncident._id,
      leadInvestigator: req.user ? req.user.name : 'Unassigned',
      summary: newIncident.description || 'Initial investigation case initialized.'
    });

    await newCase.save();

    res.status(201).json({ incident: newIncident, caseRecord: newCase });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.executePlaybook = async (req, res) => {
  try {
    const { playbookName } = req.body;
    const incident = await Incident.findById(req.params.id);

    if (!incident) return res.status(404).json({ message: 'Incident not found' });

    incident.playbookStatus = 'Running';
    incident.playbookExecuted = playbookName;
    incident.timelineEvents.push({
      timestamp: new Date(),
      event: `Automated Playbook Triggered: ${playbookName}`,
      actor: 'SOC Automation Service'
    });
    await incident.save();

    // Simulate async execution success after 1 second
    setTimeout(async () => {
      incident.playbookStatus = 'Completed';
      incident.status = 'Contained';
      incident.timelineEvents.push({
        timestamp: new Date(),
        event: `Playbook ${playbookName} completed successfully. Host network interface isolated & tokens revoked.`,
        actor: 'XDR Agent Service'
      });
      await incident.save();
    }, 1000);

    res.json({ message: `Playbook ${playbookName} initiated`, incident });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
