const express = require('express');

const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');

const {
    startInterview,completeInterview
} = require('../controllers/attemptcontroller');

router.post(
    '/interviews/:interviewId/start',
    authenticateToken,
    startInterview
);

router.patch(
    '/attempts/:attemptId/complete',
    authenticateToken,
    completeInterview
);

module.exports = router;