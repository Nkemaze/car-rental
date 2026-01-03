import React from 'react';
import { Upload, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/admin.css';

export default function EditCar() {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <Link to="/admin/cars" className="back-link">
          <ArrowLeft size={18} /> Back to Manage Cars
        </Link>
        
        <h2 className="admin-page-title">Edit Car: Mercedes-Benz C-Class</h2>

        <div className="admin-card">
          <section className="form-section">
            <h3>Car Details</h3>
            <div className="admin-form-grid">
              <div className="form-group">
                <label>Brand</label>
                <input type="text" defaultValue="Mercedes-Benz" />
              </div>
              <div className="form-group">
                <label>Model</label>
                <input type="text" defaultValue="C-Class" />
              </div>
              <div className="form-group">
                <label>Price per day</label>
                <input type="number" defaultValue="75" />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select defaultValue="Available">
                  <option value="Available">Available</option>
                  <option value="Booked">Booked</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
            </div>
          </section>

          <section className="form-section" style={{ marginTop: '30px' }}>
            <h3>Car Images</h3>
            <p className="form-hint">Upload high-quality images of the car (Max 5 images).</p>
            
            <div className="upload-dropzone">
              <Upload size={32} />
              <p>Drag & drop images here, or click to browse</p>
            </div>

            <div className="image-preview-grid">
              {/* Mock previews from Add _ Edit Car.png */}
              <div className="preview-item"><img src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=200" alt="preview" /></div>
              <div className="preview-item"><img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=200" alt="preview" /></div>
            </div>
          </section>

          <div className="form-actions">
            <button className="btn-cancel">Cancel</button>
            <button className="btn-save">Save Changes</button>
          </div>
        </div>
      </main>
    </div>
  );
}