import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchAllListings } from "../services/listingService";
import ListingCard from "../components/listings/ListingCard";
import ListingFilter from "../components/listings/ListingFilter";
import Spinner from "../components/common/Spinner";
import Alert from "../components/common/Alert";
import "./HomePage.css";

const HomePage = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("q") || "";

  useEffect(() => {
    const loadListings = async () => {
      try {
        setLoading(true);
        setError("");
        const params = {};
        if (searchQuery) params.q = searchQuery;
        const res = await fetchAllListings(params);
        setListings(res.data || []);
      } catch (err) {
        setError(err.message || "Failed to load listings");
      } finally {
        setLoading(false);
      }
    };

    loadListings();
  }, [searchQuery]);

  // Filter listings based on active category
  const filteredListings = listings.filter((item) => {
    if (activeCategory === "all") return true;
    const text = `${item.title} ${item.description} ${item.location}`.toLowerCase();
    switch (activeCategory) {
      case "trending":
        return true;
      case "beach":
        return text.includes("beach") || text.includes("ocean") || text.includes("sea");
      case "cabins":
        return text.includes("cabin") || text.includes("cottage") || text.includes("retreat");
      case "cities":
        return text.includes("city") || text.includes("loft") || text.includes("york") || text.includes("downtown");
      case "mountains":
        return text.includes("mountain") || text.includes("aspen") || text.includes("hill");
      case "countryside":
        return text.includes("villa") || text.includes("country") || text.includes("tuscany");
      case "lake":
        return text.includes("lake") || text.includes("water");
      default:
        return true;
    }
  });

  return (
    <div className="home-container">
      {/* Category Pills Bar */}
      <ListingFilter
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {error && <Alert type="error" message={error} />}

      {searchQuery && (
        <div className="home-search-results-info">
          Showing results for: <strong>"{searchQuery}"</strong> ({filteredListings.length} places)
        </div>
      )}

      {loading ? (
        <Spinner message="Discovering unique stays around the world..." />
      ) : filteredListings.length === 0 ? (
        <div className="home-empty-state">
          <h3 className="home-empty-title">
            No listings found
          </h3>
          <p className="home-empty-subtitle">Try adjusting your search criteria or explore other categories.</p>
        </div>
      ) : (
        <div className="listings-grid">
          {filteredListings.map((listing) => (
            <ListingCard key={listing._id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
