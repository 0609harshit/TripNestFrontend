import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Send } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { createReview } from "../../services/reviewService";
import Alert from "../common/Alert";

const ReviewForm = ({ listingId, onReviewAdded }) => {
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!isAuthenticated) {
    return (
      <div
        style={{
          padding: "20px",
          background: "var(--bg-light)",
          borderRadius: "var(--radius-md)",
          textAlign: "center",
          marginBottom: "28px"
        }}
      >
        <p style={{ marginBottom: "10px", color: "var(--text-muted)" }}>
          Want to share your experience?
        </p>
        <Link
          to="/login"
          style={{
            display: "inline-block",
            padding: "8px 20px",
            background: "var(--text-main)",
            color: "white",
            borderRadius: "var(--radius-sm)",
            fontSize: "0.9rem",
            fontWeight: 600
          }}
        >
          Log in to leave a review
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError("Please write a comment for your review.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await createReview(listingId, { rating, comment });
      setSuccess("Review posted successfully!");
      setComment("");
      setRating(5);
      if (onReviewAdded) {
        onReviewAdded(res.data);
      }
    } catch (err) {
      setError(err.message || "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "24px",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-md)",
        marginBottom: "32px",
        background: "#ffffff"
      }}
    >
      <h4 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "16px" }}>
        Leave a Review
      </h4>

      {error && <Alert type="error" message={error} onClose={() => setError("")} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess("")} />}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: "8px" }}>
            Rating
          </label>
          <div style={{ display: "flex", gap: "6px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                style={{ padding: "4px" }}
              >
                <Star
                  size={24}
                  fill={(hoverRating || rating) >= star ? "#FF385C" : "none"}
                  stroke={(hoverRating || rating) >= star ? "#FF385C" : "#b0b0b0"}
                  strokeWidth={2}
                />
              </button>
            ))}
            <span style={{ marginLeft: "8px", fontSize: "0.9rem", fontWeight: 600, alignSelf: "center" }}>
              {hoverRating || rating} / 5
            </span>
          </div>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: "8px" }}>
            Comment
          </label>
          <textarea
            className="form-textarea"
            rows={3}
            placeholder="How was your stay? What did you like best?"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 20px",
            background: "var(--text-main)",
            color: "white",
            borderRadius: "var(--radius-sm)",
            fontWeight: 600,
            fontSize: "0.9rem"
          }}
        >
          <Send size={16} />
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
