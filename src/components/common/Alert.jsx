import React from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

const Alert = ({ type = "error", message, onClose }) => {
  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 16px",
        borderRadius: "var(--radius-sm)",
        marginBottom: "20px",
        fontSize: "0.92rem",
        backgroundColor: isSuccess ? "#e8f5e9" : "#ffebee",
        color: isSuccess ? "#2e7d32" : "#c62828",
        border: `1px solid ${isSuccess ? "#a5d6a7" : "#ef9a9a"}`
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {isSuccess ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            color: "inherit",
            display: "flex",
            alignItems: "center",
            padding: "2px"
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default Alert;
