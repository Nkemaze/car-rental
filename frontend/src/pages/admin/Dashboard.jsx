import React from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/home.css';

export default function Dashboard() {
  const stats = [
    { label: 'Total Cars', value: '120', icon: '🚗' },
    { label: 'Total Bookings', value: '345', icon: '📅' },
    { label: 'Pending Bookings', value: '12', icon: '🕒' },
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <header className="admin-header">
          <h1>Admin Dashboard</h1>
        </header>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div>
                <p className="stat-label">{stat.label}</p>
                <h2 className="stat-value">{stat.value}</h2>
              </div>
              <span className="stat-icon">{stat.icon}</span>
            </div>
          ))}
        </div>

        <div className="activity-card">
          <h3>Recent Activity</h3>
          <ul className="activity-list">
            <li>New booking for Audi A4 by Jane Doe. <span>2 minutes ago</span></li>
            <li>Car 'Mercedes-Benz C-Class' status updated to 'Maintenance'. <span>1 hour ago</span></li>
            <li>Booking #1023 approved for John Smith. <span>Yesterday</span></li>
          </ul>
        </div>
      </main>
    </div>
  );
}