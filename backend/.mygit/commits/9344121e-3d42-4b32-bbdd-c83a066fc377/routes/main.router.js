const express = require('express');
const authRouter = require('./auth.router');
const userRouter = require('./user.router');
const repoRouter = require('./repo.router');
const issueRouter = require('./issue.router');

const mainRouter = express.Router();

mainRouter.use('/api/auth', authRouter);
mainRouter.use('/api/users', userRouter);
mainRouter.use('/api/repos', repoRouter);
mainRouter.use('/api/issues', issueRouter);

mainRouter.get('/', (req, res) => {
    res.send('Welcome to Version Control API!');
});

module.exports = mainRouter;