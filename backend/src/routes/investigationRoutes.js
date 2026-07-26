const express = require('express');
const router = express.Router();
const { getInvestigationGraph } = require('../controllers/investigationController');

router.get('/graph', getInvestigationGraph);

module.exports = router;
