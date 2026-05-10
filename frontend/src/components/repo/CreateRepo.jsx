import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import { Button } from "@primer/react";
import { API_BASE_URL } from "../../api";
import { LockIcon, GlobeIcon } from "@primer/octicons-react";
import "./create-repo.css";

const CreateRepo = () => {
  const [repoName, setRepoName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!repoName.trim()) {
      setError("Repository name is required.");
      return;
    }

    if (repoName.includes(" ") || !/^[a-zA-Z0-9._-]+$/.test(repoName)) {
      setError("Repository name may only contain alphanumeric characters, hyphens, underscores, and periods.");
      return;
    }

    setLoading(true);

    try {
      const userId = localStorage.getItem("userId");
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_BASE_URL}/repo/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: repoName,
          description: description,
          visibility: visibility,
          userId: userId,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        navigate(`/repo/${data.repository._id}`);
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Failed to create repository.");
      }
    } catch (err) {
      console.error("Error creating repository:", err);
      setError("Failed to create repository. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="create-repo-page">
        <div className="container">
          <div className="create-repo-header">
            <h1 className="page-title">Create a new repository</h1>
            <p className="page-subtitle">
              A repository contains all project files, including the revision history.
            </p>
          </div>

          <div className="create-repo-form-container">
            <form onSubmit={handleSubmit} className="create-repo-form">
              <div className="form-section">
                <div className="form-group">
                  <label htmlFor="repo-owner" className="form-label">
                    Owner
                  </label>
                  <div className="owner-selector">
                    <img
                      src="https://github.com/images/error/octocat_happy.gif"
                      alt="Owner avatar"
                      className="owner-avatar"
                    />
                    <span className="owner-name">username</span>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="repo-name" className="form-label">
                    Repository name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="repo-name"
                    value={repoName}
                    onChange={(e) => setRepoName(e.target.value)}
                    className="form-input repo-name-input"
                    placeholder="my-awesome-project"
                    required
                  />
                  <p className="input-help">
                    Great repository names are short and memorable.
                  </p>
                </div>

                <div className="form-group">
                  <label htmlFor="repo-description" className="form-label">
                    Description <span className="optional">(optional)</span>
                  </label>
                  <textarea
                    id="repo-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-input form-textarea"
                    placeholder="A short description of this repository"
                    rows="3"
                  />
                  <p className="input-help">
                    A description helps people understand what your repository is about.
                  </p>
                </div>
              </div>

              <div className="form-section">
                <div className="visibility-section">
                  <h3 className="section-title">Visibility</h3>
                  <p className="section-description">
                    Choose who can see this repository.
                  </p>

                  <div className="visibility-options">
                    <label className="visibility-option">
                      <input
                        type="radio"
                        name="visibility"
                        value="public"
                        checked={visibility === "public"}
                        onChange={(e) => setVisibility(e.target.value)}
                        className="visibility-radio"
                      />
                      <div className="visibility-content">
                        <div className="visibility-header">
                          <GlobeIcon className="visibility-icon" />
                          <span className="visibility-title">Public</span>
                        </div>
                        <p className="visibility-description">
                          Anyone on the internet can see this repository. You choose who can commit.
                        </p>
                      </div>
                    </label>

                    <label className="visibility-option">
                      <input
                        type="radio"
                        name="visibility"
                        value="private"
                        checked={visibility === "private"}
                        onChange={(e) => setVisibility(e.target.value)}
                        className="visibility-radio"
                      />
                      <div className="visibility-content">
                        <div className="visibility-header">
                          <LockIcon className="visibility-icon" />
                          <span className="visibility-title">Private</span>
                        </div>
                        <p className="visibility-description">
                          You choose who can see and commit to this repository.
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <div className="form-actions">
                <Button
                  type="submit"
                  disabled={loading || !repoName.trim()}
                  sx={{
                    backgroundColor: '#238636',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: '1px solid #238636',
                    '&:hover': {
                      backgroundColor: '#2ea043',
                      borderColor: '#2ea043'
                    },
                    '&:disabled': {
                      backgroundColor: '#238636',
                      opacity: 0.5,
                      cursor: 'not-allowed'
                    }
                  }}
                >
                  {loading ? "Creating repository..." : "Create repository"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateRepo;