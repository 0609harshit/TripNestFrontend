import React from "react";
import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";

const ListingCard = ({ listing }) => {
  const imageUrl =
    listing.image?.url ||
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60";

  // Calculate average rating if reviews present
  const reviewsCount = listing.reviews?.length || listing.review?.length || 0;
  let avgRating = "New";
  if (reviewsCount > 0) {
    const listReviews = listing.reviews || listing.review;
    const totalRating = listReviews.reduce((sum, r) => sum + (r.rating || 0), 0);
    avgRating = (totalRating / reviewsCount).toFixed(1);
  }

  return (
    <Link to={`/listings/${listing._id}`} className="listing-card">
      <div className="listing-card-img-wrapper">
        <img
          src={imageUrl}
          alt={listing.title}
          className="listing-card-img"
          loading="lazy"
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            color: "white",
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))"
          }}
          aria-label="Save listing"
        >
          <Heart size={22} fill="rgba(0,0,0,0.3)" stroke="white" strokeWidth={2} />
        </button>
      </div>

      <div className="listing-card-content">
        <div className="listing-card-header">
          <span className="listing-card-location">
            {listing.location}, {listing.country}
          </span>
          <div className="listing-card-rating">
            <Star size={14} fill="#222" stroke="#222" />
            <span>{avgRating}</span>
          </div>
        </div>

        <p className="listing-card-title">{listing.title}</p>

        <p className="listing-card-price">
          <strong>₹{Number(listing.price).toLocaleString("en-IN")}</strong>{" "}
          <span>/ night</span>
        </p>
      </div>
    </Link>
  );
};

export default ListingCard;
