import { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../api";
import { useAuth } from "../../authContext";
import { Button } from "@primer/react";
import { EyeIcon, EyeClosedIcon } from "@primer/octicons-react";
import "./auth.css";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setCurrentUser } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/login`, {
        email: email,
        password: password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      setCurrentUser(res.data.userId);
      setLoading(false);

      window.location.href = "/";
    } catch (err) {
      console.error(err);
      setError("Incorrect username or password.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <img
            src="https://github.githubassets.com/images/modules/site/copilot/copilot.png"
            alt="GitHub Logo"
            className="auth-logo"
          />
          <h1 className="auth-title">Sign in to GitHub</h1>
        </div>

        <div className="auth-form-container">
          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Username or email address
              </label>
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                required
                autoComplete="username"
              />
            </div>

            <div className="form-group">
              <div className="password-label-row">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <a href="#" className="forgot-password-link">
                  Forgot password?
                </a>
              </div>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input password-input"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeClosedIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
              sx={{
                width: '100%',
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
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">
              New to GitHub?{" "}
              <Link to="/signup" className="auth-link">
                Create an account
              </Link>
            </p>
          </div>
        </div>

        <div className="auth-terms">
          <p className="terms-text">
            By signing in, you agree to our{" "}
            <a href="#" className="terms-link">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="terms-link">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
        