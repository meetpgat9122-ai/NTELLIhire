const express = require('express');
const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');

const {
    getAttemptEvaluation,
    getPerformanceSummary
} = require('../controllers/evaluationController');

router.get(
    '/attempts/:attemptId/evaluation',
    authenticateToken,
    getAttemptEvaluation
);

router.get(
    '/attempts/:attemptId/summary',
    authenticateToken,
    getPerformanceSummary
);

module.exports = router;