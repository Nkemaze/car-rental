import React from 'react';
import '../styles/home.css';
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/cars");
        const data = await res.json();
        setCars(data.slice(0, 6)); // FIRST 4 ONLY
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
    <div className="home-page">
      {/* Hero Section */}
        <section className="hero">
        <div className="hero-overlay">
            <div className="hero-content">
                <h1>Find Your Perfect Drive</h1>
                <p>Rent the best cars at the lowest prices. Comfort and safety guaranteed.</p>
                
                <div className="search-box">
                    <div className="search-field">
                    <label>Location</label>
                    <input type="text" placeholder="Where to pick up?" />
                    </div>
                    <div className="search-field">
                    <label>Date</label>
                    <input type="date" />
                    </div>
                    <button className="btn-search">Search Cars</button>
                </div>
            </div>
        </div>

        </section>

      {/* Featured Section (Placeholder for car list) */}
        <section className="featured container">
          <h2>Popular Models</h2>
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
        </section>
    </div>
  );
}