import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../services/axios";
import Navbar from "../../components/common/Navbar";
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
import "../../components/repo/repo-detail.css";

const RepoDetailPage = () => {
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

  const fetchRepository = useCallback(async () => {
    try {
      const response = await api.get(`/api/repos/${id}`);
      setRepository(response.data);
    } catch (err) {
      console.error("Error fetching repository:", err);
      setError("Repository not found or access denied");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRepository();
  }, [fetchRepository]);

  const fetchFilesForCommit = useCallback(async (commitId, commitsList) => {
    try {
      const response = await api.get(`/api/repos/${id}/commits/${commitId}/files`);
      setCommitFiles(response.data);
      if (commitsList) {
        setSelectedCommit(commitsList.find(c => c.commitId === commitId) || { commitId });
      }
      setSelectedFile(null);
      setFileContent("");
    } catch (err) {
      console.error("Error fetching files:", err);
    }
  }, [id]);

  const fetchCommits = useCallback(async () => {
    try {
      const response = await api.get(`/api/repos/${id}/commits`);
      const data = response.data;
      const uniqueCommits = Array.from(new Map(data.map(c => [c.commitId, c])).values());
      setCommits(uniqueCommits);
      if (data.length > 0) {
        const latest = data[data.length - 1];
        fetchFilesForCommit(latest.commitId, data);
      }
    } catch (err) {
      console.error("Error fetching commits:", err);
    }
  }, [id, fetchFilesForCommit]);

  const fetchIssues = useCallback(async () => {
    try {
      const response = await api.get(`/issues/repo/${id}`);
      setIssues(response.data);
    } catch (err) {
      console.error("Error fetching issues:", err);
    }
  }, [id]);

  useEffect(() => {
    if (activeTab === 'issues') {
      fetchIssues();
    } else if (activeTab === 'code') {
      fetchCommits();
    }
  }, [activeTab, fetchIssues, fetchCommits]);

  const handleUpdateRepo = async () => {
    try {
      await api.put(`/repo/update/${id}`, editForm);
      setRepository({ ...repository, ...editForm });
      setIsEditingSettings(false);
    } catch (err) {
      console.error("Error updating repository:", err);
    }
  };

  const handleDeleteRepo = async () => {
    if (window.confirm("Are you sure you want to delete this repository?")) {
      try {
        await api.delete(`/repo/delete/${id}`);
        navigate("/dashboard");
      } catch (err) {
        console.error("Error deleting repository:", err);
      }
    }
  };

  const handleToggleVisibility = async () => {
    const newVisibility = repository.visibility === 'private' ? 'public' : 'private';
    try {
      await api.patch(`/repo/toggle/${id}`, { visibility: newVisibility });
      setRepository({ ...repository, visibility: newVisibility });
    } catch (err) {
      console.error("Error toggling visibility:", err);
    }
  };

  const handleCreateIssue = async () => {
    try {
      await api.post(`/issues/create`, { ...newIssue, repoId: id });
      setNewIssue({ title: "", description: "" });
      setShowNewIssueForm(false);
      fetchIssues();
    } catch (err) {
      console.error("Error creating issue:", err);
    }
  };

  const handleUpdateIssue = async (issueId) => {
    try {
      await api.put(`/issues/update/${issueId}`, editIssueForm);
      setEditingIssue(null);
      fetchIssues();
    } catch (err) {
      console.error("Error updating issue:", err);
    }
  };

  const handleDeleteIssue = async (issueId) => {
    if (window.confirm("Are you sure you want to delete this issue?")) {
      try {
        await api.delete(`/issues/delete/${issueId}`);
        fetchIssues();
      } catch (err) {
        console.error("Error deleting issue:", err);
      }
    }
  };

  const handleFileClick = async (file) => {
    setSelectedFile(file);
    try {
      const res = await api.get(file.url, { responseType: 'text' });
      setFileContent(res.data);
    } catch (e) {
      console.error('Error loading file content', e);
      setFileContent('// Unable to load file');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Recently";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) return <div className="loading">Loading repository...</div>;
  if (error || !repository) return <div className="error-state"><h1>{error || "Repository not found"}</h1><Link to="/dashboard">Go to Dashboard</Link></div>;

  return (
    <>
      <Navbar />
      <div className="repo-detail-page">
        <div className="container">
          <div className="repo-header">
            <div className="repo-title-section">
              <div className="repo-visibility">
                {repository.visibility === 'private' ? <LockIcon className="visibility-icon private" /> : <GlobeIcon className="visibility-icon public" />}
              </div>
              <div className="repo-title">
                <Link to="/" className="repo-owner-link">username</Link>
                <span className="repo-separator">/</span>
                <h1 className="repo-name">{repository.name}</h1>
              </div>
            </div>
            <div className="repo-actions">
              <Button variant="outline" className="btn-outline"><EyeIcon /> Watch</Button>
              <Button variant="outline" className="btn-outline"><RepoForkedIcon /> Fork</Button>
              <Button variant="outline" className="btn-outline"><StarIcon /> Star</Button>
            </div>
          </div>

          <div className="repo-meta">
            <div className="repo-stats">
              {repository.language && (
                <span className="repo-language">
                  <span className="language-dot" style={{ backgroundColor: getLanguageColor(repository.language) }}></span>
                  {repository.language}
                </span>
              )}
              <span className="repo-stat"><StarIcon /> {repository.stars || 0}</span>
              <span className="repo-stat"><RepoForkedIcon /> {repository.forks || 0}</span>
              <span className="repo-updated">Updated {formatDate(repository.updatedAt || repository.createdAt)}</span>
            </div>
          </div>

          <div className="repo-navigation">
            <nav className="repo-nav-tabs">
              <button className={`nav-tab ${activeTab === 'code' ? 'active' : ''}`} onClick={() => setActiveTab('code')}><CodeIcon /> <span>Code</span></button>
              <button className={`nav-tab ${activeTab === 'issues' ? 'active' : ''}`} onClick={() => setActiveTab('issues')}><IssueOpenedIcon /> <span>Issues</span></button>
              <button className={`nav-tab ${activeTab === 'pulls' ? 'active' : ''}`} onClick={() => setActiveTab('pulls')}><GitPullRequestIcon /> <span>Pull requests</span></button>
              <button className={`nav-tab ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><GearIcon /> <span>Settings</span></button>
            </nav>
          </div>

          <div className="repo-content-wrapper" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' }}>
            <div className="repo-main-content">
              {activeTab === 'code' && (
                <div className="code-section">
                  <div className="code-header">
                    <div className="branch-selector"><span className="branch-label">main</span></div>
                    <Button variant="outline" size="small"><CodeIcon /> Code</Button>
                  </div>
                  <div className="code-content">
                    {commits.length === 0 ? (
                      <div className="empty-state">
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
                    ) : (
                      <div className="file-viewer">
                        <div className="commit-list">
                          <h4>Commits</h4>
                          {commits.slice().reverse().map(c => (
                            <div key={c.commitId} className={`commit-item ${selectedCommit?.commitId === c.commitId ? 'selected' : ''}`} onClick={() => fetchFilesForCommit(c.commitId, commits)}>
                              <span className="commit-msg">{c.message}</span>
                              <span className="commit-date">{formatDate(c.createdAt)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="file-list">
                          <h4>Files in <span style={{ color: '#58a6ff' }}>{selectedCommit?.commitId?.substring(0, 7)}</span></h4>
                          {commitFiles.length === 0 ? <p className="loading-files">Loading files...</p> : (
                            <>
                              {commitFiles.map(f => {
                                const isFolder = f.name.includes('/');
                                return (
                                  <div key={f.name} className="file-item" onClick={() => handleFileClick(f)}>
                                    {isFolder ? <RepoIcon className="file-icon folder" /> : <CodeIcon className="file-icon" />}
                                    <span className="file-name">{f.name}</span>
                                  </div>
                                );
                              })}
                              {selectedFile && (
                                <div className="file-content-container">
                                  <div className="file-content-header">{selectedFile.name}</div>
                                  <pre className="file-content">{fileContent}</pre>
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
                  <div className="issues-header"><h2>Issues</h2><Button onClick={() => setShowNewIssueForm(!showNewIssueForm)} className="btn-primary">New issue</Button></div>
                  {showNewIssueForm && (
                    <div className="new-issue-form">
                      <input type="text" placeholder="Issue title" value={newIssue.title} onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })} className="form-input" />
                      <textarea placeholder="Issue description" value={newIssue.description} onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })} className="form-input form-textarea" />
                      <div className="form-actions"><Button onClick={handleCreateIssue} variant="primary">Create Issue</Button><Button onClick={() => setShowNewIssueForm(false)} variant="outline">Cancel</Button></div>
                    </div>
                  )}
                  {issues.length === 0 ? <div className="empty-state"><h3>No issues yet</h3></div> : (
                    <div className="issues-list">
                      {issues.map(issue => (
                        <div key={issue._id} className="issue-item">
                          {editingIssue === issue._id ? (
                            <div className="edit-issue-form">
                              <input type="text" value={editIssueForm.title} onChange={(e) => setEditIssueForm({ ...editIssueForm, title: e.target.value })} className="form-input" />
                              <textarea value={editIssueForm.description} onChange={(e) => setEditIssueForm({ ...editIssueForm, description: e.target.value })} className="form-input form-textarea" />
                              <div className="form-actions"><Button onClick={() => handleUpdateIssue(issue._id)} variant="primary">Save</Button><Button onClick={() => setEditingIssue(null)} variant="outline">Cancel</Button></div>
                            </div>
                          ) : (
                            <><h4>{issue.title}</h4><p>{issue.description}</p><div className="issue-actions"><Button onClick={() => { setEditingIssue(issue._id); setEditIssueForm({ title: issue.title, description: issue.description }); }} variant="invisible" size="small"><PencilIcon /> Edit</Button><Button onClick={() => handleDeleteIssue(issue._id)} variant="danger" size="small"><TrashIcon /> Delete</Button></div></>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {activeTab === 'settings' && (
                <div className="settings-section">
                  <h2>Settings</h2>
                  <div className="setting-group">
                    <h3>Repository name</h3>
                    {isEditingSettings ? <input type="text" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="form-input" /> : <input type="text" value={repository.name} className="form-input" readOnly />}
                  </div>
                  <div className="setting-group">
                    <h3>Description</h3>
                    {isEditingSettings ? <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className="form-input form-textarea" /> : <textarea value={repository.description || ""} className="form-input form-textarea" readOnly />}
                  </div>
                  <div className="setting-actions">
                    {isEditingSettings ? <><Button onClick={handleUpdateRepo} variant="primary">Save Changes</Button><Button onClick={() => setIsEditingSettings(false)} variant="outline">Cancel</Button></> : <Button onClick={() => { setIsEditingSettings(true); setEditForm({ name: repository.name, description: repository.description, visibility: repository.visibility }); }} variant="primary">Edit Repository</Button>}
                    <Button onClick={handleDeleteRepo} variant="danger">Delete Repository</Button>
                  </div>
                </div>
              )}
            </div>

            <div className="repo-sidebar">
              <div className="sidebar-section pb-4 mb-4 border-b border-[#30363d]">
                <h3 className="text-[#c9d1d9] font-semibold mb-2">About</h3>
                <p className="text-[#8b949e] text-sm">{repository.description || "No description provided."}</p>
              </div>
              <div className="sidebar-section">
                <h3 className="text-[#c9d1d9] font-semibold mb-2">Languages</h3>
                {repository.language && (
                  <div className="flex items-center gap-2 mt-2">
                    <span className="language-dot" style={{ backgroundColor: getLanguageColor(repository.language) }}></span>
                    <span className="text-sm text-[#c9d1d9]">{repository.language} 100%</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const getLanguageColor = (language) => {
  const colors = { JavaScript: '#f1e05a', TypeScript: '#2b7489', Python: '#3572A5', Java: '#b07219', 'C++': '#f34b7d', 'C#': '#178600', PHP: '#4F5D95', Ruby: '#701516', Go: '#00ADD8', Rust: '#dea584' };
  return colors[language] || '#586069';
};

export default RepoDetailPage;
