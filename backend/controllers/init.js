const fs = require('fs').promises;
const path = require('path');

async function initRepo(repoID) {
    const repoPath = path.resolve(process.cwd(), '.mygit');
    const commitPath = path.join(repoPath, 'commits');
    const stagingPath = path.join(repoPath, 'staging');

    try {
        await fs.mkdir(repoPath, { recursive: true });
        await fs.mkdir(commitPath, { recursive: true });
        await fs.mkdir(stagingPath, { recursive: true });

        await fs.writeFile(
            path.join(repoPath, 'config.json'),
            JSON.stringify({ 
                bucket: process.env.S3_BUCKET || "default-bucket",
                repoID: repoID 
            }, null, 2)
        );

        console.log('Repository initialized successfully at', repoPath);
        if (repoID) console.log('Linked to Repository ID:', repoID);
    } 
    catch (err) {
        console.error('Error initializing repository:', err);
    }
}

module.exports = { initRepo };