import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Send } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { createReview } from "../../services/reviewService";
import Alert from "../common/Alert";
import "./ReviewForm.css";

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
      <div className="review-guest-prompt">
        <p className="review-guest-prompt-text">
          Want to share your experience?
        </p>
        <Link to="/login" className="review-guest-prompt-btn">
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
    <div className="review-form-card">
      <h4 className="review-form-title">
        Leave a Review
      </h4>

      {error && <Alert type="error" message={error} onClose={() => setError("")} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess("")} />}

      <form onSubmit={handleSubmit}>
        <div className="review-form-group">
          <label className="review-form-label">
            Rating
          </label>
          <div className="review-stars-selector">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                className="review-star-btn"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`Rate ${star} star`}
              >
                <Star
                  size={24}
                  fill={(hoverRating || rating) >= star ? "#FF385C" : "none"}
                  stroke={(hoverRating || rating) >= star ? "#FF385C" : "#b0b0b0"}
                  strokeWidth={2}
                />
              </button>
            ))}
            <span className="review-rating-label">
              {hoverRating || rating} / 5
            </span>
          </div>
        </div>

        <div className="review-form-group">
          <label className="review-form-label">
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
          className="review-submit-btn"
        >
          <Send size={16} />
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
