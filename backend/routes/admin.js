const express = require('express');
const router = express.Router();
const admin = require('../controllers/adminController');
const { authMiddleware } = require('../utils/auth');
const { requireRole } = require('../utils/roles');

router.get('/users', authMiddleware, requireRole('admin'), admin.listUsers);
router.put('/users/:id/role', authMiddleware, requireRole('admin'), admin.updateRole);
router.delete('/users/:id', authMiddleware, requireRole('admin'), admin.deleteUser);

module.exports = router;
