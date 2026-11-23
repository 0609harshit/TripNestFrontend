import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Star,
  MapPin,
  Share,
  Heart,
  Edit,
  Trash2,
  ShieldCheck,
  Calendar,
  Sparkles
} from "lucide-react";
import { fetchListingById, deleteListing } from "../services/listingService";
import { useAuth } from "../context/AuthContext";
import MapView from "../components/listings/MapView";
import ReviewForm from "../components/reviews/ReviewForm";
import ReviewList from "../components/reviews/ReviewList";
import Spinner from "../components/common/Spinner";
import Alert from "../components/common/Alert";
import "./ListingDetailPage.css";

const ListingDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const loadListing = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetchListingById(id);
        setListing(res.data);
      } catch (err) {
        setError(err.message || "Failed to load listing details");
      } finally {
        setLoading(false);
      }
    };

    loadListing();
  }, [id]);

  const handleDeleteListing = async () => {
    if (!window.confirm("Are you sure you want to delete this listing? This action cannot be undone.")) {
      return;
    }

    try {
      setDeleteLoading(true);
      await deleteListing(id);
      navigate("/");
    } catch (err) {
      alert(err.message || "Failed to delete listing");
      setDeleteLoading(false);
    }
  };

  const handleReviewAdded = (newReview) => {
    setListing((prev) => ({
      ...prev,
      reviews: [newReview, ...(prev.reviews || [])]
    }));
  };

  const handleReviewDeleted = (deletedReviewId) => {
    setListing((prev) => ({
      ...prev,
      reviews: (prev.reviews || []).filter((r) => r._id !== deletedReviewId)
    }));
  };

  if (loading) {
    return <Spinner size="large" message="Loading property details..." />;
  }

  if (error || !listing) {
    return (
      <div className="container detail-error-container">
        <Alert type="error" message={error || "Listing not found"} />
        <Link to="/" className="detail-back-link">
          ← Back to all listings
        </Link>
      </div>
    );
  }

  const isOwner =
    user &&
    listing.owner &&
    (user.id === listing.owner._id ||
      user._id === listing.owner._id ||
      user.username === listing.owner.username ||
      user.role === "admin");

  const reviews = listing.reviews || listing.review || [];
  const reviewsCount = reviews.length;
  let avgRating = "New";
  if (reviewsCount > 0) {
    const totalRating = reviews.reduce((sum, r) => sum + (r.rating || 0), 0);
    avgRating = (totalRating / reviewsCount).toFixed(1);
  }

  const imageUrl =
    listing.image?.url ||
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60";

  return (
    <div className="detail-page-container">
      {/* Header */}
      <div className="detail-header">
        <h1 className="detail-title">{listing.title}</h1>
        <div className="detail-header-row">
          <div className="detail-subheading">
            <span className="detail-subheading-rating">
              <Star size={16} fill="#FF385C" stroke="#FF385C" />
              {avgRating} {reviewsCount > 0 && `· ${reviewsCount} reviews`}
            </span>
            <span>·</span>
            <span className="detail-subheading-location">
              <MapPin size={16} />
              {listing.location}, {listing.country}
            </span>
          </div>

          <div className="detail-header-actions">
            <button
              className="detail-action-btn"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: listing.title, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }
              }}
            >
              <Share size={16} /> Share
            </button>
            <button className="detail-action-btn">
              <Heart size={16} /> Save
            </button>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="detail-hero-image-wrapper">
        <img src={imageUrl} alt={listing.title} className="detail-hero-image" />
      </div>

      {/* 2-Column Layout */}
      <div className="detail-layout">
        {/* Left Column: Host, Description, Map, Reviews */}
        <div className="detail-info-section">
          <div className="host-badge-row">
            <div>
              <h2 className="host-name">
                Hosted by {listing.owner?.username || "Superhost"}
              </h2>
              <p className="host-subtext">
                Entire rental unit in {listing.location} · Experienced Superhost
              </p>
            </div>
            <div className="host-avatar">
              {(listing.owner?.username || "H").charAt(0).toUpperCase()}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="detail-highlights">
            <div className="detail-highlight-item">
              <Sparkles size={22} color="var(--primary)" />
              <div>
                <strong className="detail-highlight-title">Exceptional location</strong>
                <p className="detail-highlight-sub">Recent guests loved exploring {listing.location}.</p>
              </div>
            </div>
            <div className="detail-highlight-item">
              <ShieldCheck size={22} color="var(--primary)" />
              <div>
                <strong className="detail-highlight-title">Self check-in</strong>
                <p className="detail-highlight-sub">Check yourself in seamlessly with the smartlock.</p>
              </div>
            </div>
            <div className="detail-highlight-item">
              <Calendar size={22} color="var(--primary)" />
              <div>
                <strong className="detail-highlight-title">Free cancellation</strong>
                <p className="detail-highlight-sub">Cancel up to 48 hours before check-in for a full refund.</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="detail-description">
            <h3 className="detail-description-title">
              About this space
            </h3>
            <p className="detail-description-text">{listing.description}</p>
          </div>

          {/* Owner Action Buttons */}
          {isOwner && (
            <div className="owner-actions-banner">
              <span className="owner-actions-label">Owner actions:</span>
              <Link to={`/listings/${listing._id}/edit`} className="btn-owner-edit">
                <Edit size={16} /> Edit Listing
              </Link>
              <button
                type="button"
                onClick={handleDeleteListing}
                disabled={deleteLoading}
                className="btn-owner-delete"
              >
                <Trash2 size={16} /> {deleteLoading ? "Deleting..." : "Delete Listing"}
              </button>
            </div>
          )}

          {/* Map Section */}
          <MapView
            coordinates={listing.geometry?.coordinates}
            location={listing.location}
            country={listing.country}
          />

          {/* Reviews Section */}
          <div className="reviews-section">
            <h3 className="reviews-section-title">
              <Star size={20} fill="#FF385C" stroke="#FF385C" />
              {avgRating} · {reviewsCount} {reviewsCount === 1 ? "review" : "reviews"}
            </h3>

            <ReviewForm listingId={listing._id} onReviewAdded={handleReviewAdded} />

            <ReviewList
              reviews={reviews}
              listingId={listing._id}
              listingOwnerId={listing.owner?._id}
              onReviewDeleted={handleReviewDeleted}
            />
          </div>
        </div>

        {/* Right Column: Pricing & Booking Card */}
        <div>
          <div className="detail-price-card">
            <div className="detail-price-header">
              <div>
                <span className="detail-price-amount">
                  ₹{Number(listing.price).toLocaleString("en-IN")}
                </span>{" "}
                <span className="detail-price-night">night</span>
              </div>
              <div className="detail-price-rating">
                <Star size={14} fill="#222" stroke="#222" />
                <span>{avgRating}</span>
              </div>
            </div>

            <div className="booking-box">
              <div className="booking-dates-row">
                <div className="booking-cell bordered">
                  <label className="booking-cell-label">Check-in</label>
                  <p className="booking-cell-value">Add date</p>
                </div>
                <div className="booking-cell">
                  <label className="booking-cell-label">Checkout</label>
                  <p className="booking-cell-value">Add date</p>
                </div>
              </div>
              <div className="booking-cell">
                <label className="booking-cell-label">Guests</label>
                <p className="booking-cell-value">1 guest</p>
              </div>
            </div>

            <button
              className="detail-btn-primary"
              onClick={() => alert("Reservation system simulated. You are all set!")}
            >
              Reserve
            </button>

            <p className="pricing-notice">
              You won't be charged yet
            </p>

            <div className="pricing-breakdown">
              <div className="pricing-row">
                <span className="pricing-row-label">₹{Number(listing.price).toLocaleString("en-IN")} × 5 nights</span>
                <span>₹{(Number(listing.price) * 5).toLocaleString("en-IN")}</span>
              </div>
              <div className="pricing-row">
                <span className="pricing-row-label">Cleaning fee</span>
                <span>₹1,200</span>
              </div>
              <div className="pricing-row">
                <span className="pricing-row-label">Airbnb service fee</span>
                <span>₹850</span>
              </div>
              <div className="pricing-divider" />
              <div className="pricing-total-row">
                <span>Total before taxes</span>
                <span>₹{(Number(listing.price) * 5 + 2050).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailPage;
