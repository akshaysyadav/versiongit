import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../Navbar";
import { Button } from "@primer/react";
import { API_BASE_URL } from "../../api";
import {
  RepoIcon,
  StarIcon,
  RepoForkedIcon,
  CodeIcon,
  IssueOpenedIcon,
  GitPullRequestIcon,
  GearIcon,
  EyeIcon,
  LockIcon,
  GlobeIcon,
  PencilIcon,
  TrashIcon
} from "@primer/octicons-react";
import "./repo-detail.css";

const RepoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [repository, setRepository] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("code");
  const [isEditingSettings, setIsEditingSettings] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", description: "", visibility: "" });
  const [issues, setIssues] = useState([]);
  const [showNewIssueForm, setShowNewIssueForm] = useState(false);
  const [newIssue, setNewIssue] = useState({ title: "", description: "" });
  const [editingIssue, setEditingIssue] = useState(null);
  const [editIssueForm, setEditIssueForm] = useState({ title: "", description: "" });
  const [commits, setCommits] = useState([]);
  const [selectedCommit, setSelectedCommit] = useState(null);
  const [commitFiles, setCommitFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  useEffect(() => {
    const fetchRepository = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/repos/${id}`);
        if (response.ok) {
          const data = await response.json();
          setRepository(data);
        } else {
          setError("Repository not found");
        }
      } catch (err) {
        console.error("Error fetching repository:", err);
        setError("Failed to load repository");
      } finally {
        setLoading(false);
      }
    };

    fetchRepository();
  }, [id]);

  const handleUpdateRepo = async () => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(`${API_BASE_URL}/repo/update/${id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRepository({ ...repository, ...editForm });
      setIsEditingSettings(false);
    } catch (err) {
      console.error("Error updating repository:", err);
    }
  };

  const handleDeleteRepo = async () => {
    const token = localStorage.getItem("token");
    if (window.confirm("Are you sure you want to delete this repository?")) {
      try {
        await axios.delete(`${API_BASE_URL}/repo/delete/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        navigate("/dashboard");
      } catch (err) {
        console.error("Error deleting repository:", err);
      }
    }
  };

  const handleToggleVisibility = async () => {
    const token = localStorage.getItem("token");
    const newVisibility = repository.visibility === 'private' ? 'public' : 'private';
    try {
      await axios.patch(`${API_BASE_URL}/repo/toggle/${id}`, { visibility: newVisibility }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRepository({ ...repository, visibility: newVisibility });
    } catch (err) {
      console.error("Error toggling visibility:", err);
    }
  };

  const fetchIssues = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/issues/repo/${id}`);
      setIssues(response.data);
    } catch (err) {
      console.error("Error fetching issues:", err);
    }
  }, [id]);

  const handleCreateIssue = async () => {
    const token = localStorage.getItem("token");
    try {
      await axios.post(`${API_BASE_URL}/issues/create`, { ...newIssue, repoId: id }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewIssue({ title: "", description: "" });
      setShowNewIssueForm(false);
      fetchIssues();
    } catch (err) {
      console.error("Error creating issue:", err);
    }
  };

  const handleUpdateIssue = async (issueId) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(`${API_BASE_URL}/issues/update/${issueId}`, editIssueForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEditingIssue(null);
      fetchIssues();
    } catch (err) {
      console.error("Error updating issue:", err);
    }
  };

  const handleDeleteIssue = async (issueId) => {
    const token = localStorage.getItem("token");
    if (window.confirm("Are you sure you want to delete this issue?")) {
      try {
        await axios.delete(`${API_BASE_URL}/issues/delete/${issueId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchIssues();
      } catch (err) {
        console.error("Error deleting issue:", err);
      }
    }
  };

  const fetchFilesForCommit = useCallback(async (commitId, commitsList = commits) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/repos/${id}/commits/${commitId}/files`);
      setCommitFiles(response.data);
      setSelectedCommit(commitsList.find(c => c.commitId === commitId) || { commitId });
      setSelectedFile(null);
      setFileContent("");
    } catch (err) {
      console.error("Error fetching files:", err);
    }
  }, [id, commits]);

  const fetchCommits = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/repos/${id}/commits`);
      setCommits(response.data);
      if (response.data.length > 0) {
        const latest = response.data[response.data.length - 1];
        fetchFilesForCommit(latest.commitId, response.data);
      }
    } catch (err) {
      console.error("Error fetching commits:", err);
    }
  }, [id, fetchFilesForCommit]);

  const handleFileClick = async (file) => {
    setSelectedFile(file);
    try {
      const res = await axios.get(file.url, { responseType: 'text' });
      setFileContent(res.data);
    } catch (e) {
      console.error('Error loading file content', e);
      setFileContent('// Unable to load file');
    }
  };

  useEffect(() => {
    if (activeTab === 'issues') {
      fetchIssues();
    } else if (activeTab === 'code') {
      fetchCommits();
    }
  }, [activeTab, fetchIssues, fetchCommits]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="repo-detail-page">
          <div className="container">
            <div className="loading">Loading repository...</div>
          </div>
        </div>
      </>
    );
  }

  if (error || !repository) {
    return (
      <>
        <Navbar />
        <div className="repo-detail-page">
          <div className="container">
            <div className="error-state">
              <h1>Repository not found</h1>
              <p>The repository you're looking for doesn't exist or you don't have access to it.</p>
              <Link to="/" className="btn btn-primary">Go to Dashboard</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <Navbar />
      <div className="repo-detail-page">
        <div className="container">
          {/* Repository Header */}
          <div className="repo-header">
            <div className="repo-title-section">
              <div className="repo-visibility">
                {repository.visibility === 'private' ? (
                  <LockIcon className="visibility-icon private" />
                ) : (
                  <GlobeIcon className="visibility-icon public" />
                )}
              </div>
              <div className="repo-title">
                <Link to="/" className="repo-owner-link">username</Link>
                <span className="repo-separator">/</span>
                <h1 className="repo-name">{repository.name}</h1>
              </div>
            </div>

            <div className="repo-actions">
              <Button variant="outline" className="btn-outline">
                <EyeIcon />
                Watch
              </Button>
              <Button variant="outline" className="btn-outline">
                <RepoForkedIcon />
                Fork
              </Button>
              <Button variant="outline" className="btn-outline">
                <StarIcon />
                Star
              </Button>
            </div>
          </div>

          {/* Repository Meta */}
          <div className="repo-meta">
            <div className="repo-stats">
              {repository.language && (
                <span className="repo-language">
                  <span className="language-dot" style={{ backgroundColor: getLanguageColor(repository.language) }}></span>
                  {repository.language}
                </span>
              )}
              <span className="repo-stat">
                <StarIcon />
                {repository.stars || 0}
              </span>
              <span className="repo-stat">
                <RepoForkedIcon />
                {repository.forks || 0}
              </span>
              <span className="repo-updated">
                Updated {formatDate(repository.updatedAt || repository.createdAt)}
              </span>
            </div>
          </div>

          {/* Repository Description */}
          {repository.description && (
            <div className="repo-description">
              <p>{repository.description}</p>
            </div>
          )}

          {/* Repository Navigation */}
          <div className="repo-navigation">
            <nav className="repo-nav-tabs">
              <button
                className={`nav-tab ${activeTab === 'code' ? 'active' : ''}`}
                onClick={() => setActiveTab('code')}
              >
                <CodeIcon />
                <span>Code</span>
              </button>
              <button
                className={`nav-tab ${activeTab === 'issues' ? 'active' : ''}`}
                onClick={() => setActiveTab('issues')}
              >
                <IssueOpenedIcon />
                <span>Issues</span>
                <span className="tab-count">0</span>
              </button>
              <button
                className={`nav-tab ${activeTab === 'pulls' ? 'active' : ''}`}
                onClick={() => setActiveTab('pulls')}
              >
                <GitPullRequestIcon />
                <span>Pull requests</span>
                <span className="tab-count">0</span>
              </button>
              <button
                className={`nav-tab ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <GearIcon />
                <span>Settings</span>
              </button>
            </nav>
          </div>

          {/* Repository Content */}
          <div className="repo-content">
            {activeTab === 'code' && (
              <div className="code-section">
                <div className="code-header">
                  <div className="branch-selector">
                    <span className="branch-label">main</span>
                  </div>
                  <div className="code-actions">
                    <Button variant="outline" size="small">
                      <CodeIcon />
                      Code
                    </Button>
                  </div>
                </div>

                <div className="code-content">
                  {commits.length === 0 ? (
                    <div className="file-tree">
                      <div className="file-item">
                        <RepoIcon className="file-icon" />
                        <span className="file-name">{repository.name}</span>
                      </div>
                      <div className="empty-state">
                        <CodeIcon className="empty-icon" />
                        <h3>Get started with your repository</h3>
                        <p>Push your first folder of code using the CLI to see it here.</p>
                        <div className="cli-hint" style={{ marginTop: '20px', padding: '15px', backgroundColor: '#0d1117', borderRadius: '6px', border: '1px solid #30363d', textAlign: 'left', fontFamily: 'monospace', fontSize: '12px' }}>
                          <p style={{ color: '#8b949e', marginBottom: '8px' }}># CLI Instructions:</p>
                          <p style={{ color: '#58a6ff' }}>node index.js init {id}</p>
                          <p style={{ color: '#58a6ff' }}>node index.js add .</p>
                          <p style={{ color: '#58a6ff' }}>node index.js commit "Initial push"</p>
                          <p style={{ color: '#58a6ff' }}>node index.js push</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="file-viewer">
                      <div className="commit-list">
                        <h4>Commits</h4>
                        {commits.slice().reverse().map(c => (
                          <div 
                            key={c.commitId} 
                            className={`commit-item ${selectedCommit?.commitId === c.commitId ? 'selected' : ''}`}
                            onClick={() => fetchFilesForCommit(c.commitId)}
                          >
                            <span className="commit-msg">{c.message}</span>
                            <span className="commit-date">{formatDate(c.createdAt)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="file-list">
                        <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          Files in <span style={{ color: '#58a6ff', fontSize: '12px' }}>{selectedCommit?.commitId?.substring(0, 7)}</span>
                        </h4>
                        {commitFiles.length === 0 ? (
                          <p className="loading-files">Loading files...</p>
                        ) : (
                          <>
                            {commitFiles.map(f => {
                              const isFolder = f.name.includes('/');
                              return (
                                <div
                                  key={f.name}
                                  className="file-item"
                                  onClick={() => handleFileClick(f)}
                                >
                                  {isFolder ? <RepoIcon className="file-icon folder" /> : <CodeIcon className="file-icon" />}
                                  <span className="file-name">{f.name}</span>
                                </div>
                              );
                            })}
                            {selectedFile && (
                              <div className="file-content-container">
                                <div className="file-content-header">
                                  {selectedFile.name}
                                </div>
                                <pre className="file-content">
                                  {fileContent}
                                </pre>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'issues' && (
              <div className="issues-section">
                <div className="issues-header">
                  <h2>Issues</h2>
                  <Button onClick={() => setShowNewIssueForm(!showNewIssueForm)} className="btn-primary">
                    New issue
                  </Button>
                </div>

                {showNewIssueForm && (
                  <div className="new-issue-form">
                    <input
                      type="text"
                      placeholder="Issue title"
                      value={newIssue.title}
                      onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                      className="form-input"
                    />
                    <textarea
                      placeholder="Issue description"
                      value={newIssue.description}
                      onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                      className="form-input form-textarea"
                    />
                    <div className="form-actions">
                      <Button onClick={handleCreateIssue} variant="primary">Create Issue</Button>
                      <Button onClick={() => setShowNewIssueForm(false)} variant="outline">Cancel</Button>
                    </div>
                  </div>
                )}

                {issues.length === 0 ? (
                  <div className="empty-state">
                    <IssueOpenedIcon className="empty-icon" />
                    <h3>No issues yet</h3>
                    <p>Create an issue to start a conversation or track work that needs to be done.</p>
                    <Button onClick={() => setShowNewIssueForm(true)} className="btn-primary">
                      Create your first issue
                    </Button>
                  </div>
                ) : (
                  <div className="issues-list">
                    {issues.map(issue => (
                      <div key={issue._id} className="issue-item">
                        {editingIssue === issue._id ? (
                          <div className="edit-issue-form">
                            <input
                              type="text"
                              value={editIssueForm.title}
                              onChange={(e) => setEditIssueForm({ ...editIssueForm, title: e.target.value })}
                              className="form-input"
                            />
                            <textarea
                              value={editIssueForm.description}
                              onChange={(e) => setEditIssueForm({ ...editIssueForm, description: e.target.value })}
                              className="form-input form-textarea"
                            />
                            <div className="form-actions">
                              <Button onClick={() => handleUpdateIssue(issue._id)} variant="primary">Save</Button>
                              <Button onClick={() => setEditingIssue(null)} variant="outline">Cancel</Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <h4>{issue.title}</h4>
                            <p>{issue.description}</p>
                            <div className="issue-actions">
                              <Button onClick={() => {
                                setEditingIssue(issue._id);
                                setEditIssueForm({ title: issue.title, description: issue.description });
                              }} variant="invisible" size="small">
                                <PencilIcon /> Edit
                              </Button>
                              <Button onClick={() => handleDeleteIssue(issue._id)} variant="danger" size="small">
                                <TrashIcon /> Delete
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'pulls' && (
              <div className="pulls-section">
                <div className="pulls-header">
                  <h2>Pull requests</h2>
                  <Button className="btn-primary">
                    New pull request
                  </Button>
                </div>
                <div className="empty-state">
                  <GitPullRequestIcon className="empty-icon" />
                  <h3>No pull requests yet</h3>
                  <p>Create a pull request to propose changes to this repository.</p>
                  <Button className="btn-primary">
                    Create your first pull request
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="settings-section">
                <h2>Settings</h2>
                <div className="settings-content">
                  <div className="setting-group">
                    <h3>Repository name</h3>
                    <p>Change the name of your repository</p>
                    {isEditingSettings ? (
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className="form-input"
                      />
                    ) : (
                      <input
                        type="text"
                        value={repository.name}
                        className="form-input"
                        readOnly
                      />
                    )}
                  </div>

                  <div className="setting-group">
                    <h3>Description</h3>
                    <p>A short description of this repository</p>
                    {isEditingSettings ? (
                      <textarea
                        value={editForm.description}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        className="form-input form-textarea"
                      />
                    ) : (
                      <textarea
                        value={repository.description || ""}
                        className="form-input form-textarea"
                        readOnly
                      />
                    )}
                  </div>

                  <div className="setting-group">
                    <h3>Visibility</h3>
                    <p>Change repository visibility</p>
                    <div className="visibility-setting">
                      <span className={`visibility-badge ${repository.visibility}`}>
                        {repository.visibility === 'private' ? <LockIcon /> : <GlobeIcon />}
                        {repository.visibility}
                      </span>
                      <Button onClick={handleToggleVisibility} variant="outline" size="small">
                        Toggle Visibility
                      </Button>
                    </div>
                  </div>

                  <div className="setting-actions">
                    {isEditingSettings ? (
                      <>
                        <Button onClick={handleUpdateRepo} variant="primary">Save Changes</Button>
                        <Button onClick={() => setIsEditingSettings(false)} variant="outline">Cancel</Button>
                      </>
                    ) : (
                      <Button onClick={() => {
                        setIsEditingSettings(true);
                        setEditForm({ name: repository.name, description: repository.description, visibility: repository.visibility });
                      }} variant="primary">Edit Repository</Button>
                    )}
                    <Button onClick={handleDeleteRepo} variant="danger">Delete Repository</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

// Helper function to get language colors
const getLanguageColor = (language) => {
  const colors = {
    JavaScript: '#f1e05a',
    TypeScript: '#2b7489',
    Python: '#3572A5',
    Java: '#b07219',
    'C++': '#f34b7d',
    'C#': '#178600',
    PHP: '#4F5D95',
    Ruby: '#701516',
    Go: '#00ADD8',
    Rust: '#dea584'
  };
  return colors[language] || '#586069';
};

export default RepoDetail;