const express = require('express');

const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');

const {
    submitAnswer
} = require('../controllers/answercontroller');

router.post(
    '/attempts/:attemptId/questions/:questionId/answer',
    authenticateToken,
    submitAnswer
);

module.exports = router;
