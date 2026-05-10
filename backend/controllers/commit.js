const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

async function commitRepo(message) {
    const repoPath = path.resolve(process.cwd(), '.mygit');
    const stagingPath = path.join(repoPath, 'staging');
    const commitsPath = path.join(repoPath, 'commits');

    try {
        const commitID = uuidv4();
        const commitDir = path.join(commitsPath, commitID);

        await fs.mkdir(commitDir, { recursive: true });

        await copyRecursive(stagingPath, commitDir);

        await fs.writeFile(
            path.join(commitDir, 'message.json'),
            JSON.stringify({
                message,
                timestamp: new Date().toISOString()
            }, null, 2)
        );

        console.log(`Committed with ID: ${commitID}`);

    
        await fs.rm(stagingPath, { recursive: true, force: true });
        await fs.mkdir(stagingPath, { recursive: true });

    } catch (err) {
        console.error('Commit failed:', err.message);
    }
}

async function copyRecursive(src, dest) {
    const stats = await fs.stat(src);
    if (stats.isDirectory()) {
        await fs.mkdir(dest, { recursive: true });
        const files = await fs.readdir(src);
        for (const file of files) {
            await copyRecursive(path.join(src, file), path.join(dest, file));
        }
    } else {
        await fs.copyFile(src, dest);
    }
}

module.exports = { commitRepo };