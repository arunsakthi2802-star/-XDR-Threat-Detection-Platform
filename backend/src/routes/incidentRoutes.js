const express = require('express');
const router = express.Router();
const { getIncidents, createIncident, executePlaybook } = require('../controllers/incidentController');

router.get('/', getIncidents);
router.post('/', createIncident);
router.post('/:id/playbook', executePlaybook);

module.exports = router;
