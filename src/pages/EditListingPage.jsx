import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Upload } from "lucide-react";
import { fetchListingById, updateListing } from "../services/listingService";
import Spinner from "../components/common/Spinner";
import Alert from "../components/common/Alert";
import "./ListingForm.css";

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
    <div className="container listing-form-container">
      <Link to={`/listings/${id}`} className="listing-form-back-link">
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
            <div className="upload-dropzone">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="upload-file-input"
              />
              <Upload size={28} color="var(--primary)" className="upload-icon" />
              <p className="upload-title">
                {selectedFile ? selectedFile.name : "Upload new image"}
              </p>
            </div>

            <p className="upload-divider-text">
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
              <div className="image-preview-wrapper">
                <img src={previewUrl} alt="Preview" className="image-preview-img" />
              </div>
            )}
          </div>

          <div className="form-grid-row">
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

          <div className="form-actions-row">
            <button type="submit" className="btn-submit" disabled={updating}>
              {updating ? "Saving Changes..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/listings/${id}`)}
              className="btn-cancel"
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
