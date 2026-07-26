const aiCopilotService = require('../services/aiCopilotService');

exports.analyzeAlertAI = async (req, res) => {
  try {
    const analysis = await aiCopilotService.analyzeAlert(req.body);
    res.json(analysis);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.chatAICopilot = async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ message: 'Prompt is required' });

    const response = await aiCopilotService.answerQuestion(prompt);
    res.json(response);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
