const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/authMiddleware'); // 👈 Ye import karna zaroori hai

// 1. Signup Route
router.post('/signup', authController.signup);

// 2. Login Route
router.post('/login', authController.login);

// 3. Profile Route (Ise exports ke upar rakhein)
router.get('/profile', auth, (req, res) => {
    res.json({ message: "Welcome to your profile!", user: req.user });
});

module.exports = router; // 👈 Ye hamesha sabse niche hona chahiye