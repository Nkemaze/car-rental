import { Link, useNavigate } from "react-router-dom";
import { Car } from "lucide-react";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <Car className="nav-icon" /> MINI Rental
        </Link>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cars">Cars</Link></li>

          {user && (
            <li>
              <Link to="/my-bookings">My Bookings</Link>
            </li>
          )}

          {user?.role === "admin" && (
            <li>
              <Link to="/admin">Admin</Link>
            </li>
          )}
        </ul>

        <div className="nav-buttons">
          {!user ? (
            <>
              <Link to="/login" className="btn-login">Sign In</Link>
              <Link to="/register" className="btn-register">Register</Link>
            </>
          ) : (
            <>
              <span className="nav-user" style={{textAlign:"center", alignContent:"center"}}>
                Hi, {user.name.split(" ")[0]}
              </span>
              <button onClick={handleLogout} className="btn-register">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
