const express = require('express');
const router = express.Router();
const { login, signup, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', login);
router.post('/signup', signup);
router.get('/profile', protect, getProfile);

module.exports = router;
