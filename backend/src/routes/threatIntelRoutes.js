const express = require('express');
const router = express.Router();
const { lookupIOC, getAllIntel } = require('../controllers/threatIntelController');

router.post('/lookup', lookupIOC);
router.get('/', getAllIntel);

module.exports = router;
