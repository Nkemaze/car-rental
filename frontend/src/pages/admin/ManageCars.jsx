import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Edit, Trash2 } from "lucide-react";
import AdminSidebar from "../../components/AdminSidebar";
import "../../styles/admin.css";

export default function ManageCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 🔐 Fetch cars (ADMIN ONLY)
  useEffect(() => {
    const fetchCars = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/api/cars", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch cars");
        }

        const data = await res.json();
        setCars(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [navigate]);

  // 🗑️ Delete car
  const handleDelete = async (carId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this car?"
    );
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(
        `http://localhost:3000/api/cars/${carId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to delete car");
      }

      // Remove car from UI
      setCars((prev) => prev.filter((car) => car._id !== carId));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <p className="admin-main">Loading cars...</p>;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <header className="admin-header-flex">
          <h1>Manage Car Inventory</h1>
          <Link to="/admin/cars/add" className="btn-add">
            <Plus size={18} /> Add New Car
          </Link>
        </header>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Car Details</th>
                <th>Price / Day</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {cars.length > 0 ? (
                cars.map((car) => (
                  <tr key={car._id}>
                    <td>
                      <div className="table-car-info">
                        <img
                          src={
                            car.image?.length
                              ? `http://localhost:3000${car.image[0]}`
                              : "https://via.placeholder.com/80x50"
                          }
                          alt={car.model}
                          className="table-thumb"
                        />
                        <div>
                          <strong>{car.brand}</strong>
                          <p>{car.model}</p>
                        </div>
                      </div>
                    </td>

                    <td>{car.priceperday} FCFA</td>

                    <td>
                      <span
                        className={`status-pill ${car.Status.toLowerCase()}`}
                      >
                        {car.Status}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">
                        <Link
                          to={`/admin/cars/edit/${car._id}`}
                          className="icon-btn edit"
                        >
                          <Edit size={16} />
                        </Link>

                        <button
                          className="icon-btn delete" style={{width:"fit-content"}}
                          onClick={() => handleDelete(car._id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    No cars found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
