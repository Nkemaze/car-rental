import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Car } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo-red">
            <Car className="nav-icon" /> MINI Rental
          </div>
          <p>Your journey starts here with MINI Car Rental. Reliable cars, unbeatable prices.</p>
          <div className="social-icons">
            <Facebook size={20} />
            <Twitter size={20} />
            <Instagram size={20} />
            <Linkedin size={20} />
          </div>
        </div>

        <div className="footer-links">
          <h4>Links</h4>
          <Link to="/about">Home</Link>
          <Link to="/careers">Cars</Link>
          <Link to="/press">About </Link>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/help">Help Center</Link>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 MINI Car Rental. All rights reserved.</p>
      </div>
    </footer>
  );
}