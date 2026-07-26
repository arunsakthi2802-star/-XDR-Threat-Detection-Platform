const express = require('express');
const router = express.Router();
const { getSOCDashboardStats } = require('../controllers/dashboardController');

router.get('/stats', getSOCDashboardStats);

module.exports = router;
