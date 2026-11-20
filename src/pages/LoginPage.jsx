import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogIn, Compass } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/common/Alert";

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
    <div className="container" style={{ padding: "60px 0" }}>
      <div className="form-card" style={{ maxWidth: "480px" }}>
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: "#FFF0F2",
              color: "var(--primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}
          >
            <Compass size={28} />
          </div>
          <h1 className="form-title" style={{ marginBottom: "6px" }}>Welcome back</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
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
        <div
          style={{
            marginTop: "24px",
            paddingTop: "20px",
            borderTop: "1px solid var(--border-color)",
            textAlign: "center"
          }}
        >
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "10px" }}>
            Quick fill demo accounts:
          </p>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
            <button
              type="button"
              onClick={() => handleFillDemo("host")}
              style={{
                fontSize: "0.82rem",
                padding: "6px 14px",
                border: "1px solid var(--border-dark)",
                borderRadius: "var(--radius-full)",
                background: "var(--bg-light)"
              }}
            >
              Demo Superhost
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo("traveler")}
              style={{
                fontSize: "0.82rem",
                padding: "6px 14px",
                border: "1px solid var(--border-dark)",
                borderRadius: "var(--radius-full)",
                background: "var(--bg-light)"
              }}
            >
              Demo Traveler
            </button>
          </div>
        </div>

        <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.9rem" }}>
          <span style={{ color: "var(--text-muted)" }}>Don't have an account? </span>
          <Link to="/register" style={{ fontWeight: 600, textDecoration: "underline" }}>
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
