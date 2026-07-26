const express = require('express');
const router = express.Router();
const { getLogs, ingestLog } = require('../controllers/logController');

router.get('/', getLogs);
router.post('/ingest', ingestLog);

module.exports = router;
