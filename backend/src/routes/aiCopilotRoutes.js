const express = require('express');
const router = express.Router();
const { analyzeAlertAI, chatAICopilot } = require('../controllers/aiCopilotController');

router.post('/analyze-alert', analyzeAlertAI);
router.post('/chat', chatAICopilot);

module.exports = router;
