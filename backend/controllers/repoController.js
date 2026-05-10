const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");
const { s3, S3_BUCKET } = require("../config/aws-config");

async function createRepository(req, res) {
  const {
    name,
    issues = [],
    content = [],
    description,
    visibility = "public",
  } = req.body;

  const owner = req.user.id;

  if (!name) {
    return res.status(400).json({
      error: "Repository name is required!",
    });
  }

  try {
    const db = await getDB();

    const repoCollection = db.collection("repositories");
    const usersCollection = db.collection("users");

    const newRepo = {
      name,
      description,
      visibility,
      owner: new ObjectId(owner),
      content,
      issues,
    };

    const result = await repoCollection.insertOne(newRepo);

    await usersCollection.updateOne(
      { _id: new ObjectId(owner) },
      {
        $push: {
          repository: result.insertedId,
        },
      }
    );

    return res.status(201).json({
      message: "Repository created!",
      repositoryID: result.insertedId.toString(),
    });

  } catch (err) {
    console.error("Error during repository creation:", err);

    return res.status(500).json({
      error: "Server error",
    });
  }
}

async function getAllRepositories(req, res) {
  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repos = await repoCollection.find().toArray();

    return res.json(repos);

  } catch (err) {
    console.error("Error fetching repos:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function fetchRepositoryById(req, res) {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repo = await repoCollection.findOne({ _id: new ObjectId(id) });

    if (!repo) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    return res.json(repo); 

  } catch (err) {
    console.error("Error fetching repo:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function fetchRepositoryByName(req, res) {
  const { name } = req.params;

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repos = await repoCollection.find({ name }).toArray();

    return res.json(repos);

  } catch (err) {
    console.error("Error fetching repo by name:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function fetchRepositoriesForCurrentUser(req, res) {
  const { userID } = req.params;

  if (!ObjectId.isValid(userID)) {
    return res.status(400).json({ error: "Invalid User ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repos = await repoCollection
      .find({ owner: new ObjectId(userID) })
      .toArray();

    if (repos.length === 0) {
      return res.status(404).json({ error: "No repositories found!" });
    }

    return res.json({ message: "Repositories found!", repos });

  } catch (err) {
    console.error("Error fetching user repos:", err);
    return res.status(500).json({ error: "Server error" });
  }
}



async function updateRepositoryById(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repo = await repoCollection.findOne({ _id: new ObjectId(id) });

    if (!repo) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    if (repo.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    const updateFields = {};

    if (description !== undefined) {
      updateFields.description = description;
    }

    const updateQuery = {};

    if (content) {
      updateQuery.$push = { content };
    }

    if (Object.keys(updateFields).length > 0) {
      updateQuery.$set = updateFields;
    }

    if (Object.keys(updateQuery).length === 0) {
      return res.status(400).json({ error: "No valid updates provided!" });
    }

    const result = await repoCollection.updateOne(
      { _id: new ObjectId(id) },
      updateQuery
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    return res.json({ message: "Repository updated successfully!" });

  } catch (err) {
    console.error("Error updating repo:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function toggleVisibilityById(req, res) {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repo = await repoCollection.findOne({ _id: new ObjectId(id) });

    if (!repo) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    if (repo.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    const newVisibility = repo.visibility === "public" ? "private" : "public";

    await repoCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { visibility: newVisibility } }
    );

    return res.json({ message: "Visibility toggled!" });

  } catch (err) {
    console.error("Error toggling visibility:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function deleteRepositoryById(req, res) {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repo = await repoCollection.findOne({
      _id: new ObjectId(id),
    });

    if (!repo) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    if (repo.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    const usersCollection = db.collection("users");

    await usersCollection.updateOne(
      { _id: repo.owner },
      {
        $pull: {
          repository: new ObjectId(id),
        },
      }
    );

    const result = await repoCollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    return res.json({ message: "Repository deleted successfully!" });

  } catch (err) {
    console.error("Error deleting repo:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function addCommitToRepo(req, res) {
  const { id } = req.params;
  const { commitId, message, files } = req.body;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid Repo ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const commit = {
      commitId,
      message,
      files,
      createdAt: new Date(),
    };

    const result = await repoCollection.updateOne(
      { _id: new ObjectId(id), "commits.commitId": { $ne: commitId } },
      { $push: { commits: commit } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    return res.json({ message: "Commit added successfully!" });
  } catch (err) {
    console.error("Error adding commit:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function getCommitsForRepo(req, res) {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid Repo ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repo = await repoCollection.findOne(
      { _id: new ObjectId(id) },
      { projection: { commits: 1 } }
    );

    if (!repo) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    return res.json(repo.commits || []);
  } catch (err) {
    console.error("Error fetching commits:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function getFilesForCommit(req, res) {
  const { id, commitId } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid Repo ID" });
  }

  try {
    const db = await getDB();
    const repoCollection = db.collection("repositories");

    const repo = await repoCollection.findOne({ _id: new ObjectId(id) });

    if (!repo) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    const commit = (repo.commits || []).find((c) => c.commitId === commitId);

    if (!commit) {
      return res.status(404).json({ error: "Commit not found!" });
    }

    const filesWithUrls = await Promise.all(
      commit.files.map(async (file) => {
        const params = {
          Bucket: S3_BUCKET,
          Key: `repos/${id}/commits/${commitId}/${file}`,
          Expires: 3600, // 1 hour
        };
        const url = await s3.getSignedUrlPromise("getObject", params);
        return { name: file, url };
      })
    );

    return res.json(filesWithUrls);
  } catch (err) {
    console.error("Error fetching files for commit:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
  createRepository,
  getAllRepositories,
  fetchRepositoryById,
  fetchRepositoryByName,
  fetchRepositoriesForCurrentUser,
  updateRepositoryById,
  toggleVisibilityById,
  deleteRepositoryById,
  addCommitToRepo,
  getCommitsForRepo,
  getFilesForCommit,
};