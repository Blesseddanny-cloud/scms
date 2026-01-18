const express = require('express');
const router = express.Router();
const { register, login, me, updateProfile } = require('../controllers/authController');
const { authMiddleware } = require('../utils/auth');
const { registerValidator, loginValidator, handleValidation } = require('../utils/validation');

router.post('/register', registerValidator, handleValidation, register);
router.post('/login', loginValidator, handleValidation, login);
router.get('/me', authMiddleware, me);
router.put('/me', authMiddleware, updateProfile);

module.exports = router;
