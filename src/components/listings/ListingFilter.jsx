import React from "react";
import {
  Flame,
  Palmtree,
  Home,
  Building2,
  Mountain,
  Trees,
  Anchor,
  Sparkles
} from "lucide-react";
import "./ListingFilter.css";

const categories = [
  { id: "all", label: "All Listings", icon: Sparkles },
  { id: "trending", label: "Trending", icon: Flame },
  { id: "beach", label: "Beachfront", icon: Palmtree },
  { id: "cabins", label: "Cabins", icon: Home },
  { id: "cities", label: "Iconic Cities", icon: Building2 },
  { id: "mountains", label: "Mountains", icon: Mountain },
  { id: "countryside", label: "Countryside", icon: Trees },
  { id: "lake", label: "Lakefront", icon: Anchor }
];

const ListingFilter = ({ activeCategory, onSelectCategory }) => {
  return (
    <div className="category-filter-bar">
      {categories.map((cat) => {
        const IconComponent = cat.icon;
        const isActive = activeCategory === cat.id;

        return (
          <button
            type="button"
            key={cat.id}
            className={`category-pill ${isActive ? "active" : ""}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            <IconComponent size={24} strokeWidth={isActive ? 2.2 : 1.8} />
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ListingFilter;
