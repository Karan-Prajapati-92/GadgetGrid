const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authmiddl');
const { admin } = require('../middleware/adminMiddle');
const { registerUser, loginUser, getUsers } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/users', protect, admin, getUsers);

module.exports = router;