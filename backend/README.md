# Car Rental Backend

This is the **backend API** for the Car Rental Management System, built with **Node.js**, **Express**, and **MongoDB**. It provides endpoints for managing cars, bookings, and user authentication.

---

## **Features**

* User Authentication & Authorization (JWT based)
* Customer bookings:

  * Create booking
  * Cancel booking
  * View own bookings
* Admin management:

  * Add, update, delete cars
  * Approve/confirm bookings
  * View all bookings
* Role-based access control (customer/admin)

---

## **Tech Stack**

* Node.js & Express.js
* MongoDB (Mongoose)
* JWT for authentication
* Bcrypt for password hashing

---

## **Getting Started**

### **Installation**

```bash
git clone <backend-repo-url>
cd backend
npm install
npm run dev
```

This will start the server on `http://localhost:3000`.

### **Environment Variables**

Create a `.env` file in the backend root directory:

```env
MONGO_URI=mongodb://localhost:27017/car-rental-db
JWT_SECRET=your_jwt_secret
```

* `MONGO_URI` — MongoDB connection string
* `JWT_SECRET` — Secret key for JWT token generation

---

## **Folder Structure**

```
controllers/       # Booking, Car, User controllers
models/            # Mongoose models (Car, Booking, User)
routes/            # Express routes
middleware/        # Auth and error middleware
uploads/           # Car images
server.js          # Entry point
```

---

## **API Endpoints**

* **Auth**

  * `POST /api/auth/login`
  * `POST /api/auth/register`

* **Cars**

  * `GET /api/cars` — Get all cars
  * `POST /api/cars` — Add car (admin only)
  * `PUT /api/cars/:id` — Update car (admin only)
  * `DELETE /api/cars/:id` — Delete car (admin only)

* **Bookings**

  * `GET /api/bookings` — Get user bookings or all bookings for admin
  * `POST /api/bookings` — Create a booking
  * `PUT /api/bookings/:id/confirm` — Confirm booking (admin only)
  * `PUT /api/bookings/:id/cancel` — Cancel booking

---

## **Notes**

* All protected routes require the `Authorization: Bearer <token>` header.
* When a car is deleted or missing, associated bookings are automatically removed.
* Use Postman or frontend to test endpoints.
