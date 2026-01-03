import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AvailableCars from './pages/AvailableCars';
import CarDetails from './pages/CarDetails';
import Dashboard from './pages/admin/Dashboard';
import ManageBookings from './pages/admin/ManageBookings';
import EditCars from './pages/admin/EditCars';
import AddCar from './pages/admin/AddCar';
import ManageCars from './pages/admin/ManageCars';
import MyBookings from './pages/MyBookings';



function AppContent() {
  const location = useLocation();
  
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <>
      {/* Only show Navbar if NOT on an admin page */}
      {!isAdminPath && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cars" element={<AvailableCars />} />
        <Route path="/cars/:id" element={<CarDetails />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/bookings" element={<ManageBookings />} />
        <Route path="/admin/cars" element={<ManageCars />} /> 
        <Route path="/admin/cars/edit/:id" element={<EditCars />} />
        <Route path="/admin/cars/add" element={<AddCar />} />
      </Routes>

      {!isAdminPath && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}