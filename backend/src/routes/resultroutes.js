const express = require('express');

const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');

const {
    createResult
} = require('../controllers/resultcontroller');

router.post(
    '/attempts/:attemptId/result',
    authenticateToken,
    createResult
);

module.exports = router;