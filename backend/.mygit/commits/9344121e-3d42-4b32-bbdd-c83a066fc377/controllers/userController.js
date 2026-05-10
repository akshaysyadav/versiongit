const jsonwebtoken = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

async function getAllUsers (req, res) {
    try{
        const db = getDB();
        const usersCollection = db.collection('users');

        const users = await usersCollection
            .find({}, { projection: { password: 0 } })
            .toArray();
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

async function signUp(req, res) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'All fields required' });
    }

    try {
        const db = getDB();
        const usersCollection = db.collection('users');

        const existingUser = await usersCollection.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            username,
            email,
            password: hashedPassword,
            followedUsers: [],
            starRepos: []
        };

        const result = await usersCollection.insertOne(newUser);

        const token = jsonwebtoken.sign(
            { id: result.insertedId },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '1h' }
        );

        return res.status(201).json({
            token, userId : result.insertedId
        });

    } catch (error) {
        console.error('Signup error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function login(req, res){
    const { email, password } = req.body;
    try {
        const db = getDB();
        const usersCollection = db.collection('users');
        const user = await usersCollection.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jsonwebtoken.sign({ id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
        res.status(200).json({ token , userId : user._id });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};


async function getUserProfile(req, res) {
    const userId = req.params.id;
    if (!ObjectId.isValid(userId)) {
        return res.status(400).json({ message: 'Invalid user ID' });
    }
    try {
        const db = getDB();
        const usersCollection = db.collection('users');
        const repoCollection = db.collection('repositories');

        const user = await usersCollection.findOne({ _id: new ObjectId(userId) });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const repositories = await repoCollection.find({
            owner: new ObjectId(userId)
        }).toArray();

        delete user.password;

        return res.status(200).json({
            ...user,
            repositories
        });

    } catch (error) {
        console.error('Get user error:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

async function updateUserProfile(req, res) {
    const userId = req.params.id;

    if (!ObjectId.isValid(userId)) {
        return res.status(400).json({ message: "Invalid ID" });
    }

    if (req.user.id !== userId) {
        return res.status(403).json({
            message: "Unauthorized"
        });
    }

    const allowedUpdates = ["username", "email"];

    const updateData = {};

    allowedUpdates.forEach((field) => {
        if (req.body[field] !== undefined) {
            updateData[field] = req.body[field];
        }
    });

    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ message: "No valid fields to update" });
    }

    try {
        const db = getDB();
        const usersCollection = db.collection('users');

        const result = await usersCollection.findOneAndUpdate(
            { _id: new ObjectId(userId) },
            { $set: updateData },
            { returnDocument: 'after' } 
        );

        console.log("Update result:", result);

        if (!result) {
            return res.status(404).json({ message: "User not found" });
        }

        const updatedUser = result;
        delete updatedUser.password; 

        return res.status(200).json({
            message: "Profile updated",
            user: updatedUser
        });

    } catch (error) {
        console.error("Error during updating:", error);
        return res.status(500).json({ message: "Server error" });
    }
}

async function deleteUserProfile(req, res) {
  const currentID = req.params.id;

  if (!ObjectId.isValid(currentID)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  if (req.user.id !== currentID) {
    return res.status(403).json({ message: "Unauthorized" });
  }

  try {
    const db = getDB(); 
    const usersCollection = db.collection("users");
    const repoCollection = db.collection("repositories");

    await repoCollection.deleteMany({
      owner: new ObjectId(currentID),
    });

    const result = await usersCollection.deleteOne({
      _id: new ObjectId(currentID),
    });

    if (result.deletedCount === 0) { 
      return res.status(404).json({ message: "User not found!" });
    }

    return res.status(200).json({ message: "User Profile Deleted!" });

  } catch (err) {
    console.error("Error during delete:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
    getAllUsers,
    signUp,
    login,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile
};