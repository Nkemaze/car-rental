import React, { useState } from "react";
import { Upload, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/AdminSidebar";
import "../../styles/admin.css";

export default function AddCar() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    priceperday: "",
    status: "Available",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Handle text/select inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file selection
  const handleFileChange = (e) => {
    setImages(e.target.files);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.brand || !formData.model || !formData.priceperday) {
      alert("Please fill all required fields");
      return;
    }

    if (images.length === 0) {
      alert("Please upload at least one image");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token"); // your JWT token
      const data = new FormData();

      data.append("brand", formData.brand);
      data.append("model", formData.model);
      data.append("priceperday", formData.priceperday);
      data.append("status", formData.status);

      // Append images (backend expects 'image')
      for (let i = 0; i < images.length; i++) {
        data.append("image", images[i]);
      }

      const res = await fetch("http://localhost:3000/api/cars", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`, // auth token required
        },
        body: data,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to create car");
      }

      alert("Car created successfully!");
      navigate("/admin/cars"); // redirect to Manage Cars
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <Link to="/admin/cars" className="back-link">
          <ArrowLeft size={18} /> Back to Inventory
        </Link>

        <h2 className="admin-page-title">Add New Car</h2>

        <div className="admin-card">
          <form onSubmit={handleSubmit}>
            {/* Vehicle Info */}
            <section className="form-section">
              <h3>Vehicle Information</h3>

              <div className="admin-form-grid">
                <div className="form-group">
                  <label>Brand Name</label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Model Name</label>
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Price per Day</label>
                  <input
                    type="number"
                    name="priceperday"
                    value={formData.priceperday}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Availability Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Available">Available</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Booked">Booked</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Images */}
            <section className="form-section" style={{ marginTop: "32px" }}>
              <h3>Media & Images</h3>

              <div className="upload-dropzone">
                <div className="upload-icon-circle">
                  <Upload size={24} />
                </div>

                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                />
              </div>

              <div
                className="image-preview-grid"
                style={{ display: "flex", gap: "20px", marginTop: "10px" }}
              >
                {Array.from(images).map((_, i) => (
                  <div key={i} className="preview-placeholder">
                    <ImageIcon size={20} />
                  </div>
                ))}
              </div>
            </section>

            <div className="form-actions">
              <Link to="/admin/cars" className="btn-cancel">
                Cancel
              </Link>
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? "Saving..." : "Create Car Entry"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
