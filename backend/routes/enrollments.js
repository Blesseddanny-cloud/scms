const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');
const { authMiddleware } = require('../utils/auth');

router.post('/', authMiddleware, enrollmentController.enroll);
router.get('/:courseId/progress', authMiddleware, enrollmentController.getProgress);
router.get('/:courseId/certificate', authMiddleware, enrollmentController.generateCertificate);

module.exports = router;
