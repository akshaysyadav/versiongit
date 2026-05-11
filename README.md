# VersionGit 🚀

**VersionGit** is a powerful, lightweight, and custom-built Version Control System (VCS) designed to simplify collaboration and code management. It combines a robust Command Line Interface (CLI) for local operations with a modern, high-performance web dashboard for visual repository management.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: [React 18](https://reactjs.org/) with [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Next-gen utility-first CSS)
- **UI Components**: [Primer React](https://primer.style/react/) (GitHub's official design system)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Data Fetching**: [Axios](https://axios-http.com/)
- **Real-time**: [Socket.io-client](https://socket.io/)

### **Backend**
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Storage**: [AWS S3](https://aws.amazon.com/s3/) (for remote repository snapshots)
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt
- **CLI Engine**: [Yargs](https://yargs.js.org/)

---

## 💡 Problem it Solves
Traditional version control can be overwhelming for beginners or overkill for specific internal workflows. **VersionGit** bridges this gap by providing:
1. **Simplified VCS Logic**: A custom implementation of `init`, `add`, and `commit` that focuses on the essentials.
2. **Seamless Cloud Sync**: Integrated `push` and `pull` commands that sync directly to AWS S3, removing the need for complex server setups.
3. **Unified Dashboard**: A beautiful web interface to track issues, view contribution heatmaps, and manage repositories visually.
4. **Real-time Collaboration**: Built-in real-time updates via WebSockets for team interactions.

---

## ⚙️ How it Works

### **1. Local Versioning (The `.mygit` Engine)**
When you initialize a repository locally, VersionGit creates a hidden `.mygit` directory. This directory acts as your local database:
- **Staging Area**: Files are tracked in a `staging` folder before being committed.
- **Commit History**: Every commit creates a unique snapshot stored locally in the `commits` directory.

### **2. Remote Synchronization**
- **Push**: When you run `push`, VersionGit packages your latest commits and uploads them to an AWS S3 bucket linked to your account.
- **Pull**: Fetches the latest snapshots from S3 and synchronizes your local workspace.

### **3. Web Dashboard**
The frontend communicates with the Node.js backend to provide:
- **Repository Insights**: View file structures and commit histories.
- **Issue Tracking**: Create, manage, and resolve project-specific issues.
- **Contribution Graph**: A GitHub-style heatmap to track your activity.

---

## 🚀 Getting Started

### **Prerequisites**
- Node.js (v16+)
- MongoDB Atlas or local instance
- AWS Account (S3 Bucket access)

### **Installation**

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd versiongit
   ```

2. **Setup Backend**:
   ```bash
   cd backend
   npm install
   # Create a .env file based on the provided sample
   npm start
   ```

3. **Setup Frontend**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

---

## 💻 CLI Commands

The `backend/index.js` serves as the CLI entry point. You can run these commands from the terminal:

| Command | Description |
| :--- | :--- |
| `node index.js init <repoID>` | Initialize a new local repository |
| `node index.js add <file>` | Add a file to the staging area |
| `node index.js commit <message>` | Commit staged changes with a message |
| `node index.js push` | Push local commits to S3 |
| `node index.js pull` | Pull latest snapshots from S3 |
| `node index.js revert <commitID>` | Revert to a specific commit state |

---

## 🛡️ Security
- **Helmet**: Secured HTTP headers.
- **Rate Limiting**: Protection against brute-force attacks on the API.
- **Bcrypt**: Industrial-strength password hashing.
- **JWT**: Stateless authentication for all API endpoints.

---

## 🎨 Design Philosophy
VersionGit follows a **Dark Mode First** aesthetic, utilizing the **Primer Design System** to ensure a familiar yet premium experience for developers. Micro-animations powered by **Framer Motion** provide subtle feedback for a "live" interface feeling.
