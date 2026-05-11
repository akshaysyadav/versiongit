# VersionGit 🚀

<div align="center">

### A Modern Custom Version Control System with CLI + Web Dashboard

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Database-MongoDB-brightgreen?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Storage-AWS%20S3-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Auth-JWT-red?style=for-the-badge" />
</p>

<p align="center">
  <strong>VersionGit</strong> is a lightweight and developer-friendly Version Control System (VCS) built from scratch with a custom CLI engine, AWS S3 remote storage, and a modern GitHub-inspired dashboard.
</p>

</div>

---

# 🌐 Live Demo

### 🔗 Frontend
👉 https://versiongit-1.onrender.com

### 🔗 Backend API
👉 https://versiongit-1.onrender.com

---

# 📸 Features

## ⚡ Core Version Control Features
- Initialize repositories locally
- Stage files before commit
- Create commit snapshots
- Revert to previous commits
- Push repositories to cloud storage
- Pull latest repository state
- Custom `.mygit` repository engine

---

## ☁️ Cloud Synchronization
- AWS S3 integration for repository backup
- Remote repository storage
- Snapshot-based synchronization
- Lightweight push/pull mechanism

---

## 🎨 Modern Web Dashboard
- GitHub-inspired UI
- Dark mode premium interface
- Repository management system
- Contribution heatmap
- Issue tracking system
- Real-time updates using Socket.io
- Responsive design for all devices

---

# 🛠️ Tech Stack

## Frontend
| Technology | Usage |
|---|---|
| React 18 | Frontend Framework |
| Vite | Fast Build Tool |
| Tailwind CSS v4 | Styling |
| Primer React | UI Components |
| Framer Motion | Animations |
| Axios | API Calls |
| Socket.io-client | Real-time Communication |

---

## Backend
| Technology | Usage |
|---|---|
| Node.js | Runtime Environment |
| Express.js | Backend Framework |
| MongoDB + Mongoose | Database |
| AWS S3 | Remote Repository Storage |
| JWT | Authentication |
| Bcrypt | Password Hashing |
| Yargs | CLI Engine |

---

# 💡 Problem Statement

Traditional version control systems can feel complicated for beginners and heavy for smaller workflows.

**VersionGit** solves this by:
- Simplifying core version control concepts
- Providing easy-to-understand CLI commands
- Offering cloud sync without complex setup
- Combining CLI power with a visual dashboard
- Enabling collaboration with real-time updates

---

# ⚙️ System Architecture

```text
             ┌───────────────────┐
             │   Local Machine   │
             │   VersionGit CLI  │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │   Node.js Server  │
             │   Express API     │
             └─────────┬─────────┘
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
 ┌───────────────┐          ┌────────────────┐
 │   MongoDB     │          │    AWS S3      │
 │ User & Repo   │          │ Repo Snapshots │
 └───────────────┘          └────────────────┘
```

---

# 🧠 How VersionGit Works

## 1️⃣ Repository Initialization
```bash
node index.js init <repoID>
```

Creates a hidden `.mygit` directory that stores:
- staged files
- commit snapshots
- metadata

---

## 2️⃣ Staging Files
```bash
node index.js add <file>
```

Moves files into the staging area before commit.

---

## 3️⃣ Commit Changes
```bash
node index.js commit "message"
```

Creates a snapshot of staged files.

---

## 4️⃣ Push to Cloud
```bash
node index.js push
```

Uploads repository snapshots to AWS S3.

---

## 5️⃣ Pull Latest Changes
```bash
node index.js pull
```

Downloads latest repository state from remote storage.

---

# 🚀 Installation Guide

# 📦 Clone Repository

```bash
git clone <your-repository-url>
cd versiongit
```

---

# 🔧 Backend Setup

```bash
cd backend
npm install
```

## Create `.env` file

```env
PORT=3000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_BUCKET_NAME=your_bucket_name
AWS_REGION=your_region
```

## Start Backend

```bash
npm start
```

---

# 💻 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 📂 Project Structure

```text
versiongit/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── context/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   └── index.js
│
└── README.md
```

---

# 💻 CLI Commands

| Command | Description |
|---|---|
| `node index.js init <repoID>` | Initialize repository |
| `node index.js add <file>` | Add file to staging |
| `node index.js commit <message>` | Commit changes |
| `node index.js push` | Push to cloud |
| `node index.js pull` | Pull latest changes |
| `node index.js revert <commitID>` | Revert repository |

---

# 🔐 Security Features

- JWT Authentication
- Password Hashing using Bcrypt
- Helmet Security Middleware
- API Rate Limiting
- Secure REST APIs
- Protected Routes

---

# 🎨 UI/UX Design

VersionGit follows:
- 🌑 Dark Mode First Design
- ⚡ Smooth Animations
- 📱 Fully Responsive Layout
- 🎯 GitHub-inspired Interface
- 🧩 Modular Component Structure

---

# 📈 Future Improvements

- Branching System
- Merge Conflict Resolution
- Repository Forking
- Team Collaboration
- Commit Diff Viewer
- Pull Requests
- CI/CD Integration
- Docker Deployment

---

# 👨‍💻 Author

## Akshay Yadav

Built with ❤️ using MERN Stack, AWS, and Custom VCS Logic.

---

# ⭐ Support

If you like this project:

🌟 Star the repository  
🍴 Fork the project  
🛠️ Contribute to VersionGit

---

# 📜 License

This project is licensed under the MIT License.

---

<div align="center">

### 🚀 VersionGit — Simplifying Version Control for Everyone

</div>