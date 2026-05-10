const express = require("express");
const repoController = require("../controllers/repoController");
const authMiddleware = require("../middleware/authMiddleware");

const repoRouter = express.Router();

repoRouter.post("/create", authMiddleware, repoController.createRepository);
repoRouter.get("/", repoController.getAllRepositories);
repoRouter.get("/search/:name", repoController.fetchRepositoryByName);
repoRouter.get("/:id", repoController.fetchRepositoryById);
repoRouter.get("/user/:userID", repoController.fetchRepositoriesForCurrentUser);
repoRouter.put("/update/:id", authMiddleware, repoController.updateRepositoryById);
repoRouter.delete("/delete/:id", authMiddleware, repoController.deleteRepositoryById);
repoRouter.patch("/toggle/:id", authMiddleware, repoController.toggleVisibilityById);

// Commit routes (POST made public for CLI ease, add auth in production)
repoRouter.post("/:id/commits", repoController.addCommitToRepo);
repoRouter.get("/:id/commits", repoController.getCommitsForRepo);
repoRouter.get("/:id/commits/:commitId/files", repoController.getFilesForCommit);

module.exports = repoRouter;