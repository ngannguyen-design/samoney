const express = require('express');
const { signinUser, signupUser } = require('../controllers/userController');

const router = express.Router();

// sign in route
router.post('/signin', signinUser);

// sign up route
router.post('/signup', signupUser);

module.exports = router;


