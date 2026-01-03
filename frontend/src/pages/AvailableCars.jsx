import React from 'react';
import '../styles/home.css'; 
import { Link } from 'react-router-dom';
import { useEffect, useState } from "react";

// const CARS = [
//   { id: 1, name: 'Toyota Camry', price: 55, status: 'Available', img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400' },
//   { id: 2, name: 'Honda CR-V', price: 70, status: 'Booked', img: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?q=80&w=400' },
//   { id: 3, name: 'Ford Fiesta', price: 40, status: 'Available', img: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?q=80&w=400' },
//   { id: 4, name: 'BMW 5 Series', price: 120, status: 'Available', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=400' },
// ];

export default function AvailableCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/cars");
        const data = await res.json();
        setCars(data); // FIRST 4 ONLY
      } catch (err) {
        console.error("Failed to fetch cars");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  if (loading) return <p className="container">Loading cars...</p>;
  return (
    <div className="container" style={{ padding: '40px 90px' }}>
      <header className="page-header">
        <h1>Available Rental Cars</h1>
        <p>Browse our selection of quality vehicles available for rent.</p>
      </header>

      {/* Filter Section from Available Cars.jpg */}
      <div className="filter-card">
        <div className="filter-grid">
          <div className="filter-group">
            <label>Keyword Search</label>
            <input type="text" placeholder="Search by model, brand..." />
          </div>
          <div className="filter-group">
            <label>Brand</label>
            <select><option>All Brands</option></select>
          </div>
          <div className="filter-group">
            <label>Price Range</label>
            <select><option>Any Price</option></select>
          </div>
          <div className="filter-group">
            <label>Car Type</label>
            <select><option>All Types</option></select>
          </div>
        </div>
        <button className="btn-primary" style={{ marginTop: '20px', width: 'auto', padding: '10px 40px' }}>
          Apply Filters
        </button>
      </div>

      {/* Car Grid */}
        <div className="car-grid">
            {cars.map((car) => (
                <div key={car._id} className="car-card">
                <div className="car-image" style={{ backgroundImage: `url(http://localhost:3000${car.image[0]})` }}>
                    <span className={`status-badge ${car.Status.toLowerCase()}`}>{car.Status}</span>
                </div>
                <div className="car-info">
                    <h3>{car.name}</h3>
                    <p className="car-price"><strong>${car.priceperday}</strong> / day</p>
                    
                    <Link to={`/cars/${car._id}`}><button className="btn-primary" style={{ width: '100%' }}>Book Now</button></Link>
                </div>
                </div>
            ))}
        </div>
    </div>
  );
}