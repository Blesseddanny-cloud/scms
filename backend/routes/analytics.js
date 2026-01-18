const express = require('express');
const router = express.Router();
const analytics = require('../controllers/analyticsController');
const { authMiddleware } = require('../utils/auth');
const { requireRole } = require('../utils/roles');

router.get('/summary', authMiddleware, analytics.summary);
router.get('/enrollments/export', authMiddleware, requireRole('admin'), analytics.exportEnrollments);

module.exports = router;
