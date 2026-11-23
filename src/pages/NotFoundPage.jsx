import React from "react";
import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import "./NotFoundPage.css";

const NotFoundPage = () => {
  return (
    <div className="container notfound-container">
      <div className="notfound-icon-circle">
        <Compass size={36} />
      </div>
      <h1 className="notfound-title">
        Page not found
      </h1>
      <p className="notfound-desc">
        We can't seem to find the page you're looking for. The link might be broken or the listing may have been removed.
      </p>
      <Link to="/" className="notfound-btn">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
