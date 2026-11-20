import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Upload, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { createListing } from "../services/listingService";
import Alert from "../components/common/Alert";

const CreateListingPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    country: "",
    imageUrl: ""
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "imageUrl" && value && !selectedFile) {
      setPreviewUrl(value);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("location", formData.location);
      data.append("country", formData.country);

      if (selectedFile) {
        data.append("image", selectedFile);
      } else if (formData.imageUrl) {
        data.append("imageUrl", formData.imageUrl);
      }

      const res = await createListing(data);
      navigate(`/listings/${res.data._id}`);
    } catch (err) {
      setError(err.message || "Failed to create listing");
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <Link
        to="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          color: "var(--text-muted)",
          marginBottom: "24px",
          fontSize: "0.9rem"
        }}
      >
        <ArrowLeft size={16} /> Back to explore
      </Link>

      <div className="form-card">
        <h1 className="form-title">Airbnb your home</h1>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: "28px", fontSize: "0.95rem" }}>
          Tell us about your space to start welcoming travelers.
        </p>

        {error && <Alert type="error" message={error} onClose={() => setError("")} />}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Listing Title</label>
            <input
              type="text"
              name="title"
              className="form-input"
              placeholder="e.g. Scenic Hilltop Cabin with Panoramic View"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-textarea"
              rows={4}
              placeholder="Describe what makes your space special, unique features, amenities..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Image Upload / URL */}
          <div className="form-group">
            <label className="form-label">Listing Photo</label>
            <div
              style={{
                border: "2px dashed var(--border-dark)",
                borderRadius: "var(--radius-md)",
                padding: "24px",
                textAlign: "center",
                background: "var(--bg-light)",
                position: "relative",
                cursor: "pointer"
              }}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0,
                  cursor: "pointer"
                }}
              />
              <Upload size={32} color="var(--primary)" style={{ margin: "0 auto 8px" }} />
              <p style={{ fontWeight: 600, fontSize: "0.92rem" }}>
                {selectedFile ? selectedFile.name : "Click or drag to upload a high-res photo"}
              </p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                PNG, JPG, or WEBP (Max 5MB)
              </p>
            </div>

            <p style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--text-muted)", margin: "8px 0" }}>
              — OR enter direct image URL —
            </p>
            <input
              type="url"
              name="imageUrl"
              className="form-input"
              placeholder="https://images.unsplash.com/..."
              value={formData.imageUrl}
              onChange={handleChange}
            />

            {previewUrl && (
              <div style={{ marginTop: "12px", borderRadius: "var(--radius-sm)", overflow: "hidden", height: "180px" }}>
                <img src={previewUrl} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}
          </div>

          {/* Price, Location, Country */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className="form-group">
              <label className="form-label">Price per night (₹)</label>
              <input
                type="number"
                name="price"
                min="1"
                className="form-input"
                placeholder="1500"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location / City</label>
              <input
                type="text"
                name="location"
                className="form-input"
                placeholder="e.g. Malibu, California"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Country</label>
            <input
              type="text"
              name="country"
              className="form-input"
              placeholder="e.g. United States"
              value={formData.country}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Publishing listing..." : "Publish Listing"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateListingPage;
