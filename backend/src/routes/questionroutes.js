const express = require('express');

const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/roleMiddleware');

const {
    createQuestion,
    getQuestionsByInterview
} = require('../controllers/questioncontroller');

router.post(
    '/questions',
    authenticateToken,
    authorizeRole('Admin'),
    createQuestion
);
router.get(
    '/interviews/:interviewId/questions',
    authenticateToken,
    getQuestionsByInterview
);

module.exports = router;