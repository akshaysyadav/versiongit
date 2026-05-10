const fs = require("fs").promises;
const path = require("path");
const http = require("http");
const { s3, S3_BUCKET } = require("../config/aws-config");

const AWS = require('aws-sdk');

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

async function pushRepo() {
    const repoPath = path.resolve(process.cwd(), ".mygit");
    const commitsPath = path.join(repoPath, "commits");

    try {
        const configPath = path.join(repoPath, "config.json");
        const config = JSON.parse(await fs.readFile(configPath, "utf-8"));
        const repoID = config.repoID;

        if (!repoID) {
            console.error("Error: No repoID found in config.json. Please run 'init <repoID>' again.");
            return;
        }

        const commitDirs = await fs.readdir(commitsPath);
        for (const commitDir of commitDirs) {
            const commitPath = path.join(commitsPath, commitDir);
            const messagePath = path.join(commitPath, "message.json");
            
            let message = "No message";
            try {
                const msgData = JSON.parse(await fs.readFile(messagePath, "utf-8"));
                message = msgData.message;
            } catch (e) {}

            const files = await getFiles(commitPath);
            const relativeFiles = [];

            for (const filePath of files) {
                if (filePath.endsWith("message.json")) continue;
                
                const relativePath = path.relative(commitPath, filePath);
                const fileContent = await fs.readFile(filePath);
                
                const params = {
                    Bucket: S3_BUCKET,
                    Key: `repos/${repoID}/commits/${commitDir}/${relativePath}`,
                    Body: fileContent,
                };

                await s3.upload(params).promise();
                relativeFiles.push(relativePath);
            }

            // After pushing all files for this commit, notify the backend
            console.log(`Pushed ${relativeFiles.length} files for commit ${commitDir} to S3.`);
            console.log(`Notifying backend: http://localhost:3000/api/repos/${repoID}/commits`);
            
            try {
                const response = await notifyBackend(repoID, commitDir, message, relativeFiles);
                console.log(`✅ Success: Commit ${commitDir} recorded in database. Response: ${response}`);
            } catch (err) {
                console.error(`❌ Error notifying backend for commit ${commitDir}:`, err.message);
                console.error("Make sure your backend server is running on http://localhost:3000");
            }
        }

        console.log("All commits pushed to S3 and recorded.");
    } catch (err) {
        console.error("Error pushing to S3 : ", err);
    }
}

function notifyBackend(repoID, commitId, message, files) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({ commitId, message, files });
        const options = {
            hostname: "localhost",
            port: 3000,
            path: `/api/repos/${repoID}/commits`,
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Content-Length": Buffer.byteLength(postData),
            }
        };

        const req = http.request(options, (res) => {
            let body = "";
            res.on("data", (chunk) => (body += chunk));
            res.on("end", () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    resolve(body);
                } else {
                    reject(new Error(`Status Code: ${res.statusCode} - ${body}`));
                }
            });
        });

        req.on("error", (e) => reject(e));
        req.write(postData);
        req.end();
    });
}

async function getFiles(dir) {
    const dirents = await fs.readdir(dir, { withFileTypes: true });
    const files = await Promise.all(dirents.map((dirent) => {
        const res = path.resolve(dir, dirent.name);
        return dirent.isDirectory() ? getFiles(res) : res;
    }));
    return files.flat(Infinity);
}

module.exports = { pushRepo };
