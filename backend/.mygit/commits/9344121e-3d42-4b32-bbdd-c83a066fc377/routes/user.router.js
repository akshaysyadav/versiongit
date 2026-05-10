const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const userRouter = express.Router();

userRouter.get('/', userController.getAllUsers);
userRouter.get('/:id',userController.getUserProfile);
userRouter.put('/update/:id', authMiddleware, userController.updateUserProfile);
userRouter.delete('/delete/:id', authMiddleware, userController.deleteUserProfile);

module.exports = userRouter;