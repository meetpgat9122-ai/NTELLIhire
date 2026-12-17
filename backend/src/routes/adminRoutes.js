const express = require('express');

const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

const {
    getAllAttempts
} = require('../controllers/adminController');

router.get(
    '/admin/attempts',
    authenticateToken,
    adminOnly,
    getAllAttempts
);

module.exports = router;





