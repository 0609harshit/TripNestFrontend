import React from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import "./Alert.css";

const Alert = ({ type = "error", message, onClose }) => {
  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div className={`alert-box ${isSuccess ? "success" : "error"}`}>
      <div className="alert-content">
        {isSuccess ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="alert-close-btn"
          aria-label="Close alert"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default Alert;
