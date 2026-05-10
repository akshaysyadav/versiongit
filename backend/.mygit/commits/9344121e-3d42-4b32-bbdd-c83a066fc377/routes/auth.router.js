const express = require('express');
const userController = require('../controllers/userController');

const authRouter = express.Router();

authRouter.post('/signup', userController.signUp);       
authRouter.post('/login', userController.login);

module.exports = authRouter;
