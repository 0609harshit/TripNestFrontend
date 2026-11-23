import React from "react";
import { Globe } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-links">
          <span>© 2026 Airbnb, Inc. · Decoupled React & Express Project</span>
          <a href="#" className="footer-link">Privacy</a>
          <span className="footer-dot">·</span>
          <a href="#" className="footer-link">Terms</a>
          <span className="footer-dot">·</span>
          <a href="#" className="footer-link">Sitemap</a>
        </div>

        <div className="footer-settings">
          <div className="footer-setting-item">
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
