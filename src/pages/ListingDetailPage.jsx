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
      <div className="container" style={{ padding: "60px 0" }}>
        <Alert type="error" message={error || "Listing not found"} />
        <Link to="/" style={{ textDecoration: "underline", color: "var(--primary)" }}>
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px"
          }}
        >
          <div className="detail-subheading">
            <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--text-main)", fontWeight: 600 }}>
              <Star size={16} fill="#FF385C" stroke="#FF385C" />
              {avgRating} {reviewsCount > 0 && `· ${reviewsCount} reviews`}
            </span>
            <span>·</span>
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <MapPin size={16} />
              {listing.location}, {listing.country}
            </span>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <button
              style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem", textDecoration: "underline" }}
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
            <button style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem", textDecoration: "underline" }}>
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
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "4px" }}>
                Entire rental unit in {listing.location} · Experienced Superhost
              </p>
            </div>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: "var(--primary)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.3rem",
                fontWeight: 700
              }}
            >
              {(listing.owner?.username || "H").charAt(0).toUpperCase()}
            </div>
          </div>

          {/* Key Highlights */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "24px", borderBottom: "1px solid var(--border-color)" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <Sparkles size={22} color="var(--primary)" />
              <div>
                <strong style={{ fontSize: "0.95rem" }}>Exceptional location</strong>
                <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>Recent guests loved exploring {listing.location}.</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <ShieldCheck size={22} color="var(--primary)" />
              <div>
                <strong style={{ fontSize: "0.95rem" }}>Self check-in</strong>
                <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>Check yourself in seamlessly with the smartlock.</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <Calendar size={22} color="var(--primary)" />
              <div>
                <strong style={{ fontSize: "0.95rem" }}>Free cancellation</strong>
                <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>Cancel up to 48 hours before check-in for a full refund.</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="detail-description">
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "12px" }}>
              About this space
            </h3>
            <p style={{ whiteSpace: "pre-line" }}>{listing.description}</p>
          </div>

          {/* Owner Action Buttons */}
          {isOwner && (
            <div
              style={{
                display: "flex",
                gap: "12px",
                padding: "20px",
                background: "var(--bg-light)",
                borderRadius: "var(--radius-md)",
                alignItems: "center"
              }}
            >
              <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>Owner actions:</span>
              <Link
                to={`/listings/${listing._id}/edit`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 16px",
                  background: "#ffb300",
                  color: "#000",
                  borderRadius: "var(--radius-sm)",
                  fontWeight: 600,
                  fontSize: "0.88rem"
                }}
              >
                <Edit size={16} /> Edit Listing
              </Link>
              <button
                type="button"
                onClick={handleDeleteListing}
                disabled={deleteLoading}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 16px",
                  background: "#e53935",
                  color: "white",
                  borderRadius: "var(--radius-sm)",
                  fontWeight: 600,
                  fontSize: "0.88rem"
                }}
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
            <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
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
                <span style={{ color: "var(--text-muted)" }}>night</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.9rem", fontWeight: 600 }}>
                <Star size={14} fill="#222" stroke="#222" />
                <span>{avgRating}</span>
              </div>
            </div>

            <div
              style={{
                border: "1px solid var(--border-dark)",
                borderRadius: "var(--radius-sm)",
                overflow: "hidden"
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid var(--border-dark)" }}>
                <div style={{ padding: "10px 12px", borderRight: "1px solid var(--border-dark)" }}>
                  <label style={{ fontSize: "0.68rem", fontWeight: 800, textTransform: "uppercase" }}>Check-in</label>
                  <p style={{ fontSize: "0.88rem" }}>Add date</p>
                </div>
                <div style={{ padding: "10px 12px" }}>
                  <label style={{ fontSize: "0.68rem", fontWeight: 800, textTransform: "uppercase" }}>Checkout</label>
                  <p style={{ fontSize: "0.88rem" }}>Add date</p>
                </div>
              </div>
              <div style={{ padding: "10px 12px" }}>
                <label style={{ fontSize: "0.68rem", fontWeight: 800, textTransform: "uppercase" }}>Guests</label>
                <p style={{ fontSize: "0.88rem" }}>1 guest</p>
              </div>
            </div>

            <button
              className="detail-btn-primary"
              onClick={() => alert("Reservation system simulated. You are all set!")}
            >
              Reserve
            </button>

            <p style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--text-muted)" }}>
              You won't be charged yet
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px", fontSize: "0.92rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ textDecoration: "underline" }}>₹{Number(listing.price).toLocaleString("en-IN")} × 5 nights</span>
                <span>₹{(Number(listing.price) * 5).toLocaleString("en-IN")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ textDecoration: "underline" }}>Cleaning fee</span>
                <span>₹1,200</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ textDecoration: "underline" }}>Airbnb service fee</span>
                <span>₹850</span>
              </div>
              <div style={{ height: "1px", background: "var(--border-color)", margin: "8px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1rem" }}>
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
