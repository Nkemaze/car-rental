import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Car, CalendarCheck, LogOut } from 'lucide-react';
import '../styles/navbar.css'; // We'll add sidebar styles here or in a new file

export default function AdminSidebar() {
  const location = useLocation();

  const menuItems = [
    { path: '/admin/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20}/> },
    { path: '/admin/cars', name: 'Manage Cars', icon: <Car size={20}/> },
    { path: '/admin/bookings', name: 'Manage Bookings', icon: <CalendarCheck size={20}/> },
  ];

  return (
    <div className="admin-sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo-square">🚗</div>
        <span>MINI Car Rental</span>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link 
            key={item.path}
            to={item.path} 
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
        <button className="logout-btn">
            <LogOut size={20} />
            Logout
      </button>
      </nav>
    </div>
  );
}