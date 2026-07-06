const express = require('express');
const router = express.Router();
const { signupUser, loginUser } = require('../controllers/authController');

router.post('/signup', signupUser);
router.post('/login', loginUser); // Naya Login Route linked!

module.exports = router;