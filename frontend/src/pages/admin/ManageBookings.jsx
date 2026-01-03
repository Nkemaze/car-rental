import React, { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token"); // Admin token

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/bookings", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch bookings");
        const data = await res.json();
        setBookings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token]);

  const handleConfirmBooking = async (bookingId) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/bookings/${bookingId}/confirm`,
        {
          method: "PUT", // <-- Corrected method
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to confirm booking");
      }

      const data = await res.json();
      // Update local state with the approved booking
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? data.booking : b))
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const handleMarkCompleted = async (bookingId) => {
    try {
      const res = await fetch(`http://localhost:3000/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: "Completed" }),
      });
      if (!res.ok) throw new Error("Failed to update booking");
      const updatedBooking = await res.json();
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? updatedBooking : b))
      );
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="container">Loading bookings...</p>;
  if (error) return <p className="container" style={{ color: "red" }}>{error}</p>;

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Manage Bookings</h1>

        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Car</th>
                <th>Rental Dates</th>
                <th>Total Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? (
                bookings.map((b) => (
                  <tr key={b._id}>
                    <td>{b.user?.name || b.user}</td>
                    <td>
                      {b.car?.brand} {b.car?.model} <br />
                      <small>ID: {b.car?._id || b._id}</small>
                    </td>
                    <td>
                      {new Date(b.startDate).toLocaleDateString()} -{" "}
                      {new Date(b.endDate).toLocaleDateString()}
                    </td>
                    <td>{b.totalPrice} FCFA</td>
                    <td>
                      <span className={`status-pill ${b.status.toLowerCase()}`}>
                        {b.status}
                      </span>
                    </td>
                    <td>
                      {b.status === "Pending" && (
                        <button
                          className="action-link confirm"
                          onClick={() => handleConfirmBooking(b._id)}
                        >
                          Confirm Booking
                        </button>
                      )}
                      {b.status !== "Completed" && (
                        <button
                          className="action-link complete"
                          onClick={() => handleMarkCompleted(b._id)}
                        >
                          Mark Completed
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center" }}>
                    No bookings found.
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
