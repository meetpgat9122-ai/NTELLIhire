const authenticateToken = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/roleMiddleware');
const express = require('express');
const router = express.Router();

const {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    loginUser,
    getMyProfile
} = require('../controllers/usercontroller');

router.post('/users', createUser);


router.get(
    '/users',
    authenticateToken,
    authorizeRole('Admin'),
    getUsers
);


router.get('/users/:id', getUserById);

router.put('/users/:id', updateUser);

router.delete('/users/:id', deleteUser);

router.post('/users/login', loginUser);

router.get(
    '/admin',
    authenticateToken,
    authorizeRole('Admin'),
    (req, res) => {
        res.status(200).json({
            message: 'Welcome Admin',
            user: req.user
        });
    }
);

router.get(
    '/profile',
    authenticateToken,
    
    getMyProfile
);

module.exports = router;