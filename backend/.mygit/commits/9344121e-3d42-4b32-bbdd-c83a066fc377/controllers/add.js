const fs = require('fs').promises;
const path  = require('path');

async function addRepo(filePath) {
    const repoPath = path.resolve(process.cwd(), '.mygit');
    const stagingPath = path.join(repoPath, 'staging');

    try {
        await fs.mkdir(stagingPath, { recursive: true });

        if (filePath === '.') {
            const files = await fs.readdir(process.cwd(), { withFileTypes: true });
            for (const file of files) {
                if (file.name !== '.mygit' && file.name !== 'node_modules') {
                    const fullPath = path.join(process.cwd(), file.name);
                    if (file.isDirectory()) {
                        await addDirectory(fullPath, stagingPath, file.name);
                    } else {
                        await fs.copyFile(fullPath, path.join(stagingPath, file.name));
                    }
                }
            }
            console.log('All files added to staging area.');
        } else {
            const fileName = path.basename(filePath);
            await fs.copyFile(filePath, path.join(stagingPath, fileName));
            console.log(`File ${filePath} added to staging area.`);
        }
    } catch (err) {
        console.error('Error adding to staging area:', err);
    }
}

async function addDirectory(dirPath, stagingPath, relativePath) {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        const relPath = path.join(relativePath, entry.name);
        if (entry.isDirectory()) {
            await addDirectory(fullPath, stagingPath, relPath);
        } else {
            const targetPath = path.join(stagingPath, relPath);
            await fs.mkdir(path.dirname(targetPath), { recursive: true });
            await fs.copyFile(fullPath, targetPath);
        }
    }
}

module.exports = { addRepo };