const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const { authMiddleware } = require('../utils/auth');

router.post('/', authMiddleware, quizController.createQuiz);
router.post('/:id/submit', authMiddleware, quizController.submitQuiz);

module.exports = router;
