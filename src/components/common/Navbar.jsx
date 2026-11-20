import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Compass, Search, Menu, User, PlusCircle, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar = ({ onSearch }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    } else {
      navigate(`/?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <Link to="/" className="brand">
          <Compass strokeWidth={2.4} />
          <span>airbnb</span>
        </Link>

        {/* Global Search Bar */}
        <form className="nav-search" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Search destinations, cities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-icon-btn" aria-label="Search">
            <Search size={15} strokeWidth={2.5} />
          </button>
        </form>

        {/* Right Navigation Actions */}
        <div className="nav-actions">
          <Link to="/listings/new" className="nav-btn-host">
            Airbnb your home
          </Link>

          {/* User Menu Dropdown */}
          <div style={{ position: "relative" }} ref={dropdownRef}>
            <button
              className="user-menu-btn"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-label="User menu"
            >
              <Menu size={18} />
              {isAuthenticated && user?.username ? (
                <div className="user-avatar-circle">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              ) : (
                <div className="user-avatar-circle">
                  <User size={16} />
                </div>
              )}
            </button>

            {dropdownOpen && (
              <div className="menu-dropdown">
                {isAuthenticated ? (
                  <>
                    <div style={{ padding: "12px 18px", borderBottom: "1px solid var(--border-color)" }}>
                      <p style={{ fontWeight: 600, fontSize: "0.95rem" }}>{user.username}</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{user.email}</p>
                    </div>
                    <Link to="/listings/new" onClick={() => setDropdownOpen(false)}>
                      <PlusCircle size={16} />
                      Create New Listing
                    </Link>
                    <div className="menu-divider" />
                    <button onClick={handleLogout} style={{ color: "#d32f2f" }}>
                      <LogOut size={16} />
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setDropdownOpen(false)}>
                      <strong>Log in</strong>
                    </Link>
                    <Link to="/register" onClick={() => setDropdownOpen(false)}>
                      Sign up
                    </Link>
                    <div className="menu-divider" />
                    <Link to="/listings/new" onClick={() => setDropdownOpen(false)}>
                      Airbnb your home
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
