import React from "react";

const Spinner = ({ size = "medium", message = "Loading..." }) => {
  const sizeMap = {
    small: "20px",
    medium: "36px",
    large: "54px"
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 0",
        gap: "12px",
        color: "var(--text-muted)"
      }}
    >
      <div
        style={{
          width: sizeMap[size] || sizeMap.medium,
          height: sizeMap[size] || sizeMap.medium,
          border: "3px solid #f3f3f3",
          borderTop: "3px solid var(--primary)",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite"
        }}
      />
      {message && <p style={{ fontSize: "0.9rem" }}>{message}</p>}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Spinner;
