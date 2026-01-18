const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { authMiddleware } = require('../utils/auth');
const { courseValidator, handleValidation } = require('../utils/validation');

router.get('/', courseController.listCourses);
router.post('/', authMiddleware, courseValidator, handleValidation, courseController.createCourse);
router.get('/:id', courseController.getCourse);
router.put('/:id', authMiddleware, courseController.updateCourse);
router.delete('/:id', authMiddleware, courseController.deleteCourse);

module.exports = router;
