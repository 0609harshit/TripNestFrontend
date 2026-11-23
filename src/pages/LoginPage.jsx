import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Compass } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/common/Alert";
import "./Auth.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const credentials = usernameOrEmail.includes("@")
        ? { email: usernameOrEmail, password }
        : { username: usernameOrEmail, password };

      await login(credentials);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = (role) => {
    if (role === "host") {
      setUsernameOrEmail("host@airbnb.com");
      setPassword("password123");
    } else {
      setUsernameOrEmail("traveler@airbnb.com");
      setPassword("password123");
    }
  };

  return (
    <div className="container auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-brand-icon">
            <Compass size={28} />
          </div>
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">
            Log in to manage your listings and reviews
          </p>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError("")} />}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email or Username</label>
            <input
              type="text"
              className="form-input"
              placeholder="name@example.com or username"
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Signing in..." : "Continue"}
          </button>
        </form>

        {/* Demo Fast-Login Helpers */}
        <div className="demo-accounts-section">
          <p className="demo-accounts-title">
            Quick fill demo accounts:
          </p>
          <div className="demo-accounts-buttons">
            <button
              type="button"
              onClick={() => handleFillDemo("host")}
              className="demo-account-pill"
            >
              Demo Superhost
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo("traveler")}
              className="demo-account-pill"
            >
              Demo Traveler
            </button>
          </div>
        </div>

        <div className="auth-switch-text">
          <span>Don't have an account? </span>
          <Link to="/register" className="auth-switch-link">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
