# Car Rental Frontend

This is the **frontend application** for the Car Rental Management System. Built with **React**, it provides a user interface for customers to browse cars, make bookings, and for admins to manage inventory and bookings.

---

## **Features**

* View available cars with images and details
* Car booking with start and end date selection
* User authentication (login required for booking)
* Admin dashboard to:

  * Manage car inventory (add, edit, delete cars)
  * Manage bookings (approve, cancel)
* Display booking history for customers

---

## **Tech Stack**

* React.js
* React Router DOM
* CSS (with custom styling)
* Fetch API for backend integration

---

## **Getting Started**


### **Installation**

```bash
git clone <frontend-repo-url>
cd frontend
npm install
npm start
```

This will start the development server at `http://localhost:5173`.

### **Folder Structure**

```
src/
├─ components/      # Reusable components (AdminSidebar, Header, etc.)
├─ pages/           # Pages like CarDetails, MyBookings, Admin dashboards
├─ styles/          # CSS files
└─ App.jsx          # Main app router
```

---

## **Usage**

1. Browse cars on the home page.
2. Click on a car to view details and make a booking.
3. Login is required to submit a booking.
4. Admins can log in and access the dashboard to manage cars and bookings.

---

## **Notes**

* All API requests require authentication; ensure a valid token is stored in.
