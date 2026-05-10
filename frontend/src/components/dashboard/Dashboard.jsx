import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Navbar";
import { API_BASE_URL } from "../../api";
import "./dashboard.css";
import {RepoIcon,StarIcon,RepoForkedIcon,LockIcon,GlobeIcon} from "@primer/octicons-react";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    const fetchRepositories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/repo/${userId}`);
        const data = await response.json();
        setRepositories(data.repositories || []);
      } catch (err) {
        console.error("Error while fetching repositories: ", err);
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/repo/all`);
        const data = await response.json();
        setSuggestedRepositories(data || []);
      } catch (err) {
        console.error("Error while fetching repositories: ", err);
      }
    };

    Promise.all([fetchRepositories(), fetchSuggestedRepositories()]).finally(() => {
      setLoading(false);
    });
  }, []);

  const searchResults = useMemo(() => {
    if (searchQuery === "") {
      return repositories;
    } else {
      return repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
  }, [searchQuery, repositories]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="dashboard">
          <div className="container">
            <div className="loading">Loading...</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="container">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Dashboard</h1>
            <Link to="/create" className="btn btn-primary">
              <RepoIcon />
              New repository
            </Link>
          </div>

          <div className="dashboard-content">
            <div className="repositories-section">
              <div className="section-header">
                <h2 className="section-title">Your repositories</h2>
                <div className="search-container">
                  <input
                    type="text"
                    value={searchQuery}
                    placeholder="Find a repository..."
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>
              </div>

              <div className="repositories-grid">
                {searchResults && searchResults.map((repo) => (
                  <div key={repo._id} className="repo-card">
                    <div className="repo-header">
                      <div className="repo-title-section">
                        <RepoIcon className="repo-icon" />
                        <Link to={`/repo/${repo._id}`} className="repo-link">
                          <span className="repo-owner">username</span>
                          <span className="repo-separator">/</span>
                          <span className="repo-name">{repo.name}</span>
                        </Link>
                        {repo.visibility === 'private' ? (
                          <LockIcon className="visibility-icon private" />
                        ) : (
                          <GlobeIcon className="visibility-icon public" />
                        )}
                      </div>
                      <div className="repo-actions">
                        <button className="btn btn-outline btn-small">
                          <StarIcon />
                          Star
                        </button>
                      </div>
                    </div>

                    <p className="repo-description">
                      {repo.description || "No description provided."}
                    </p>

                    <div className="repo-footer">
                      <div className="repo-stats">
                        {repo.language && (
                          <span className="repo-language">
                            <span className="language-dot" style={{ backgroundColor: getLanguageColor(repo.language) }}></span>
                            {repo.language}
                          </span>
                        )}
                        {repo.stars > 0 && (
                          <span className="repo-stat">
                            <StarIcon />
                            {repo.stars}
                          </span>
                        )}
                        {repo.forks > 0 && (
                          <span className="repo-stat">
                            <RepoForkedIcon />
                            {repo.forks}
                          </span>
                        )}
                      </div>
                      <span className="repo-updated">
                        Updated {formatDate(repo.updatedAt || repo.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {(!searchResults || searchResults.length === 0) && (
                <div className="empty-state">
                  <RepoIcon className="empty-icon" />
                  <h3>No repositories found</h3>
                  <p>Create your first repository to get started.</p>
                  <Link to="/create" className="btn btn-primary">
                    Create repository
                  </Link>
                </div>
              )}
            </div>

            <div className="sidebar">
              <div className="sidebar-section">
                <h3 className="sidebar-title">Explore repositories</h3>
                <div className="suggested-repos">
                  {suggestedRepositories && suggestedRepositories.slice(0, 5).map((repo) => (
                    <div key={repo._id} className="suggested-repo">
                      <div className="suggested-repo-header">
                        <RepoIcon className="suggested-repo-icon" />
                        <Link to={`/repo/${repo._id}`} className="suggested-repo-link">
                          <span className="suggested-repo-owner">username</span>
                          <span className="suggested-repo-separator">/</span>
                          <span className="suggested-repo-name">{repo.name}</span>
                        </Link>
                      </div>
                      <p className="suggested-repo-description">
                        {repo.description || "No description"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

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

export default Dashboard;