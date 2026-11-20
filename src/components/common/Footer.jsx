import React from "react";
import { Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <span>© 2026 Airbnb, Inc. · Decoupled React & Express Project</span>
          <a href="#" style={{ color: "var(--text-muted)" }}>Privacy</a>
          <span>·</span>
          <a href="#" style={{ color: "var(--text-muted)" }}>Terms</a>
          <span>·</span>
          <a href="#" style={{ color: "var(--text-muted)" }}>Sitemap</a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <Globe size={16} />
            <strong>English (IN)</strong>
          </div>
          <strong>₹ INR</strong>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
