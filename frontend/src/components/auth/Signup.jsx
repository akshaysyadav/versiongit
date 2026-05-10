import { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../api";
import { useAuth } from "../../authContext";
import { Button } from "@primer/react";
import { EyeIcon, EyeClosedIcon, CheckIcon } from "@primer/octicons-react";
import "./auth.css";
import { Link } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const { setCurrentUser } = useAuth();

  const validatePassword = (password) => {
    return {
      length: password.length >= 8,
      hasLower: /[a-z]/.test(password),
      hasUpper: /[A-Z]/.test(password),
      hasNumber: /\d/.test(password),
    };
  };

  const passwordValidation = validatePassword(password);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    // Validate password
    if (!passwordValidation.length || !passwordValidation.hasLower ||
        !passwordValidation.hasUpper || !passwordValidation.hasNumber) {
      setError("Password must be at least 8 characters with uppercase, lowercase, and number.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/signup`, {
        email: email,
        password: password,
        username: username,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      setCurrentUser(res.data.userId);
      setSuccess(true);
      setLoading(false);

      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Signup failed. Please try again.");
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-success">
            <CheckIcon className="success-icon" />
            <h1 className="auth-title">Welcome to GitHub!</h1>
            <p className="success-message">
              Your account has been created successfully. Redirecting you to your dashboard...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <img
            src="https://github.githubassets.com/images/modules/site/copilot/copilot.png"
            alt="GitHub Logo"
            className="auth-logo"
          />
          <h1 className="auth-title">Join GitHub</h1>
          <p className="auth-subtitle">
            Create your personal account
          </p>
        </div>

        <div className="auth-form-container">
          <form onSubmit={handleSignup} className="auth-form">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                required
                autoComplete="username"
                minLength="3"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input password-input"
                  required
                  autoComplete="new-password"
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

              {password && (
                <div className="password-requirements">
                  <div className={`requirement ${passwordValidation.length ? 'valid' : ''}`}>
                    <CheckIcon className="requirement-icon" />
                    At least 8 characters
                  </div>
                  <div className={`requirement ${passwordValidation.hasLower ? 'valid' : ''}`}>
                    <CheckIcon className="requirement-icon" />
                    One lowercase letter
                  </div>
                  <div className={`requirement ${passwordValidation.hasUpper ? 'valid' : ''}`}>
                    <CheckIcon className="requirement-icon" />
                    One uppercase letter
                  </div>
                  <div className={`requirement ${passwordValidation.hasNumber ? 'valid' : ''}`}>
                    <CheckIcon className="requirement-icon" />
                    One number
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="auth-submit-btn"
              disabled={loading || !username || !email || !password}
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
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">
              Already have an account?{" "}
              <Link to="/auth" className="auth-link">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div className="auth-terms">
          <p className="terms-text">
            By creating an account, you agree to our{" "}
            <a href="#" className="terms-link">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="terms-link">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
         