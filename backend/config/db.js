const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");

dotenv.config();

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set');
}

const client = new MongoClient(uri);

async function connectDB() {
  await client.connect();
  console.log("MongoDB Connected successfully");
}

function getDB() {
  return client.db("versionControl");
}

module.exports = {
  connectDB,
  getDB,
};
