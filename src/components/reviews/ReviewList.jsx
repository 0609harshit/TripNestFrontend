import React from "react";
import { Star, Trash2, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { deleteReview } from "../../services/reviewService";

const ReviewList = ({ reviews = [], listingId, listingOwnerId, onReviewDeleted }) => {
  const { user } = useAuth();

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    try {
      await deleteReview(listingId, reviewId);
      if (onReviewDeleted) {
        onReviewDeleted(reviewId);
      }
    } catch (err) {
      alert(err.message || "Failed to delete review");
    }
  };

  if (!reviews || reviews.length === 0) {
    return (
      <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", margin: "16px 0" }}>
        No reviews yet. Be the first to share your thoughts on this place!
      </p>
    );
  }

  return (
    <div className="reviews-grid">
      {reviews.map((rev) => {
        const authorName = rev.author?.username || rev.user || "Guest";
        const authorId = rev.author?._id || rev.author;
        const canDelete =
          user &&
          (user.id === authorId ||
            user._id === authorId ||
            user.id === listingOwnerId ||
            user._id === listingOwnerId ||
            user.role === "admin");

        const formattedDate = rev.createdAt
          ? new Date(rev.createdAt).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric"
            })
          : "Recently";

        return (
          <div key={rev._id} className="review-card">
            <div className="review-author-row">
              <div className="review-author-info">
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "var(--bg-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: "var(--text-main)"
                  }}
                >
                  {authorName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h5 style={{ fontWeight: 600, fontSize: "0.95rem" }}>{authorName}</h5>
                  <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    {formattedDate}
                  </span>
                </div>
              </div>

              {canDelete && (
                <button
                  type="button"
                  onClick={() => handleDelete(rev._id)}
                  style={{
                    color: "var(--text-muted)",
                    padding: "6px",
                    borderRadius: "4px"
                  }}
                  title="Delete review"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>

            <div className="review-stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill={i < rev.rating ? "#FF385C" : "none"}
                  stroke={i < rev.rating ? "#FF385C" : "#ddd"}
                />
              ))}
            </div>

            <p style={{ fontSize: "0.92rem", lineHeight: 1.5, color: "#333" }}>
              {rev.comment}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default ReviewList;
