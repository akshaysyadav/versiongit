import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { Button } from "@primer/react";
import { PlusIcon, PersonIcon, SearchIcon } from "@primer/octicons-react";
import "./navbar.css";

const Navbar = () => {
  const { currentUser, setCurrentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setCurrentUser(null);
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="navbar-brand">
            <img
              src="https://github.githubassets.com/images/modules/site/copilot/copilot.png"
              alt="GitHub Logo"
              className="navbar-logo"
            />
            <span className="navbar-title">GitHub</span>
          </Link>
        </div>

        <div className="navbar-center">
          <div className="search-container">
            <SearchIcon className="search-icon" />
            <input
              type="text"
              placeholder="Search or jump to..."
              className="search-input"
            />
          </div>
        </div>

        <div className="navbar-right">
          <nav className="navbar-nav">
            <Link to="/create" className="nav-link">
              <PlusIcon />
              <span className="nav-text">Create</span>
            </Link>
            <Link to="/profile" className="nav-link">
              <PersonIcon />
              <span className="nav-text">Profile</span>
            </Link>
            {currentUser ? (
              <Button
                variant="invisible"
                onClick={handleLogout}
                className="logout-btn"
              >
                Sign out
              </Button>
            ) : (
              <Link to="/login" className="nav-link">
                Sign in
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;