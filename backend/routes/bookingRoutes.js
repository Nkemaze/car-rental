import express from "express";
import { createBooking, getBookings, cancelBooking, confirmBooking } from "../controllers/bookingController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Customer booking routes
router.post("/", protect, createBooking);
router.get("/", protect, getBookings);
router.put("/:id/cancel", protect, cancelBooking);

// Admin route to confirm bookings
router.put("/:id/confirm", protect, adminOnly, confirmBooking);

export default router;
