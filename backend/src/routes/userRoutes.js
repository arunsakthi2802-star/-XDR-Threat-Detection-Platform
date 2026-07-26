const express = require('express');
const router = express.Router();
const { getUsers, updateUserRole } = require('../controllers/userController');

router.get('/', getUsers);
router.patch('/:id/role', updateUserRole);

module.exports = router;
