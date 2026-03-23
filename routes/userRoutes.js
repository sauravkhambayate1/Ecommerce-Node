const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const protect = require('../middleware/authMiddleware');

const { createUser, getUsers, getUser, updateUser, deleteUser } = require('../controller/userController');
const { register, login, refreshToken } = require('../controller/authController');


router.use((req, res, next) => {
    console.log(`user router middleware ${req.method} ${req.url}`);
    next();
});

router.post('/register', register);
router.post('/login', login);
router.get('/users', getUsers);
router.get('/test', (req, res) => {
    console.log("TEST ROUTE HIT");
    res.send("working");
});
router.get('/profile', protect, (req, res) => {
    res.json({
        success: true,
        userId: req.user
    });
});
router.post('/users', [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('age').isInt({ min: 1 }).withMessage('Age must be positive ')
], protect, createUser);
router.get('/users/:id', getUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.post('/refresh', refreshToken)

module.exports = router;    