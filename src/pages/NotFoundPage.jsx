import React from "react";
import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div
      className="container"
      style={{
        padding: "100px 20px",
        textAlign: "center",
        maxWidth: "500px",
        margin: "0 auto"
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          background: "var(--bg-light)",
          color: "var(--primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px"
        }}
      >
        <Compass size={36} />
      </div>
      <h1 style={{ fontSize: "2.4rem", fontWeight: 800, marginBottom: "12px" }}>
        Page not found
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "28px", lineHeight: 1.6 }}>
        We can't seem to find the page you're looking for. The link might be broken or the listing may have been removed.
      </p>
      <Link
        to="/"
        style={{
          display: "inline-block",
          padding: "12px 28px",
          background: "var(--primary)",
          color: "white",
          borderRadius: "var(--radius-sm)",
          fontWeight: 600
        }}
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
