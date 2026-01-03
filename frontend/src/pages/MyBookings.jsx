import React, { useEffect, useState } from "react";
import "../styles/home.css";
import { useNavigate } from "react-router-dom";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem("token");

      // 🔐 Must be logged in
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/api/bookings", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch bookings");
        }

        const data = await res.json();
        setBookings(data);
        console.log("TOTAL BOOKINGS FROM API:", data.length);
        console.log(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]);

  if (loading) return <p className="container">Loading bookings...</p>;

  return (
    <div className="container" style={{ padding: "60px 90px", minHeight: "80vh" }}>
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>View and manage your current and past car rentals.</p>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="bookings-list">
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div key={booking._id} className="booking-item-card">
              
              {/* Image */}
              <div className="booking-img">
                <img
                  src={
                    booking.car?.image?.[0]
                      ? `http://localhost:3000${booking.car.image[0]}`
                      : "https://via.placeholder.com/200x120?text=No+Image"
                  }
                  alt={`${booking.car?.brand || "Unknown"} ${booking.car?.model || ""}`}
                />
              </div>

              {/* Booking Details */}
              <div className="booking-details">
                <div className="booking-main-info">
                  <h3>
                    {booking.car?.model || "Unknown Car"} {booking.car?.model || ""}
                  </h3>
                  <span className="booking-id">
                    ID: {booking._id.slice(-6).toUpperCase()}
                  </span>
                </div>

                <div className="booking-meta">
                  <div className="meta-group">
                    <label>Duration</label>
                    <p>
                      {booking.startDate?.slice(0, 10) || "-"} →{" "}
                      {booking.endDate?.slice(0, 10) || "-"}
                    </p>
                  </div>

                  <div className="meta-group">
                    <label>Total Price</label>
                    <p className="price-bold">
                      {booking.totalPrice || "-"} FCFA
                    </p>
                  </div>
                </div>
              </div>

              {/* Status & Actions */}
              <div className="booking-status-section">
                <span className={`status-pill ${booking.status?.toLowerCase() || ""}`}>
                  {booking.status || "Unknown"}
                </span>

                {booking.status === "Pending" && (
                  <button className="btn-outline-sm">Cancel</button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>You haven't made any bookings yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
