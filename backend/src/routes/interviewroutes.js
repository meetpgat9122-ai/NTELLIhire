const express = require('express');

const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');

const authorizeRole = require('../middleware/roleMiddleware');

const {
    createInterview,getInterviews
} = require('../controllers/interviewcontroller');

router.post(
    '/interviews',
    authenticateToken,
    authorizeRole('Admin'),
    createInterview
);

router.get(
    '/interviews',
    authenticateToken,
    getInterviews
);

module.exports = router;