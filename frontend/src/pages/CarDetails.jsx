import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/home.css";

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loadingBooking, setLoadingBooking] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // 🔐 Get token
  const token = localStorage.getItem("token");

  /* ================= FETCH CAR ================= */
  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/cars/${id}`);
        if (!res.ok) throw new Error("Failed to fetch car");
        const data = await res.json();
        setCar(data);
      } catch (err) {
        console.error("Failed to fetch car:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  /* ================= BOOKING ================= */
  const handleBooking = async () => {
    // 🔐 Must login first
    if (!token) {
      navigate("/login");
      return;
    }

    if (!startDate || !endDate) {
      setErrorMsg("Please select both start and end dates.");
      return;
    }

    setLoadingBooking(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch("http://localhost:3000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // 🔐 SEND TOKEN
        },
        body: JSON.stringify({
          carId: car._id,
          startDate,
          endDate,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setSuccessMsg(
        `Booking successful! Total price: ${data.totalPrice} FCFA`
      );
      setStartDate("");
      setEndDate("");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingBooking(false);
    }
  };

  if (loading) return <p className="container">Loading car...</p>;
  if (!car) return <p className="container">Car not found</p>;

  return (
    <div
      className="container car-details-layout"
      style={{ padding: "40px 90px" }}
    >
      {/* ================= MAIN DETAILS ================= */}
      <div className="details-main">
        {/* Images */}
        <div className="main-car-view">
          <img
            src={`http://localhost:3000${car.image[activeImage]}`}
            alt={car.name}
            className="main-image"
          />

          <div className="thumbnail-strip">
            {car.image.map((img, index) => (
              <div
                key={index}
                className={`thumb ${
                  activeImage === index ? "active" : ""
                }`}
                onClick={() => setActiveImage(index)}
                style={{
                  backgroundImage: `url(http://localhost:3000${img})`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="info-section">
          <div className="info-header">
            <h2>{car.name}</h2>
            <span className="price-tag">
              {car.priceperday} FCFA <span>/ day</span>
            </span>
          </div>

          <div className="specs-grid">
            <div className="spec-item">
              <span>Brand :</span> <strong>{car.brand}</strong>
            </div>
            <div className="spec-item">
              <span>Status :</span>{" "}
              <strong>{car.Status}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOOKING ================= */}
      <aside className="booking-sidebar">
        <div className="booking-card">
          <h3>Book Your Ride</h3>

          {!token && (
            <p style={{ color: "orange" }}>
              You must login before booking.
            </p>
          )}

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
          {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}

          <button
            className="btn-primary"
            style={{ width: "100%", marginTop: "10px" }}
            onClick={handleBooking}
            disabled={loadingBooking}
          >
            {loadingBooking ? "Booking..." : "Submit Booking"}
          </button>
        </div>
      </aside>
    </div>
  );
}
