import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Upload } from "lucide-react";
import { fetchListingById, updateListing } from "../services/listingService";
import Spinner from "../components/common/Spinner";
import Alert from "../components/common/Alert";

const EditListingPage = () => {
  const { id } = useParams();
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
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadListing = async () => {
      try {
        setLoading(true);
        const res = await fetchListingById(id);
        const item = res.data;
        setFormData({
          title: item.title || "",
          description: item.description || "",
          price: item.price || "",
          location: item.location || "",
          country: item.country || "",
          imageUrl: item.image?.url || ""
        });
        setPreviewUrl(item.image?.url || "");
      } catch (err) {
        setError(err.message || "Failed to load listing for editing");
      } finally {
        setLoading(false);
      }
    };

    loadListing();
  }, [id]);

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
    setUpdating(true);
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

      await updateListing(id, data);
      navigate(`/listings/${id}`);
    } catch (err) {
      setError(err.message || "Failed to update listing");
      setUpdating(false);
    }
  };

  if (loading) {
    return <Spinner message="Loading listing details..." />;
  }

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <Link
        to={`/listings/${id}`}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          color: "var(--text-muted)",
          marginBottom: "24px",
          fontSize: "0.9rem"
        }}
      >
        <ArrowLeft size={16} /> Cancel and return to listing
      </Link>

      <div className="form-card">
        <h1 className="form-title">Edit Listing</h1>

        {error && <Alert type="error" message={error} onClose={() => setError("")} />}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              type="text"
              name="title"
              className="form-input"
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
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Change Image (Optional)</label>
            <div
              style={{
                border: "2px dashed var(--border-dark)",
                borderRadius: "var(--radius-md)",
                padding: "20px",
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
              <Upload size={28} color="var(--primary)" style={{ margin: "0 auto 6px" }} />
              <p style={{ fontWeight: 600, fontSize: "0.88rem" }}>
                {selectedFile ? selectedFile.name : "Upload new image"}
              </p>
            </div>

            <p style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--text-muted)", margin: "6px 0" }}>
              — OR edit image URL —
            </p>
            <input
              type="url"
              name="imageUrl"
              className="form-input"
              value={formData.imageUrl}
              onChange={handleChange}
            />

            {previewUrl && (
              <div style={{ marginTop: "12px", borderRadius: "var(--radius-sm)", overflow: "hidden", height: "160px" }}>
                <img src={previewUrl} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className="form-group">
              <label className="form-label">Price per night (₹)</label>
              <input
                type="number"
                name="price"
                min="1"
                className="form-input"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-input"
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
              value={formData.country}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
            <button type="submit" className="btn-submit" disabled={updating}>
              {updating ? "Saving Changes..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/listings/${id}`)}
              style={{
                width: "40%",
                padding: "14px",
                border: "1px solid var(--border-dark)",
                borderRadius: "var(--radius-sm)",
                fontWeight: 600,
                marginTop: "10px"
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditListingPage;
