const express = require('express');

const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');

const authorizeRole = require('../middleware/roleMiddleware');

const {
    createQuestion,
    getQuestionsByInterview,
    generateInterviewQuestions
} = require('../controllers/questioncontroller');


// Manual question creation
router.post(
    '/questions',
    authenticateToken,
    authorizeRole('Admin'),
    createQuestion
);


// Get questions of an interview
router.get(
    '/interviews/:interviewId/questions',
    authenticateToken,
    getQuestionsByInterview
);


// AI question generation
router.post(
    '/interviews/:interviewId/generate-questions',
    authenticateToken,
    authorizeRole('Admin'),
    generateInterviewQuestions
);


module.exports = router;