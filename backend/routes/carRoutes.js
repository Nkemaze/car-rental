import express from "express";
import { getCars, getCarById, createCar, updateCar, deleteCar } from "../controllers/carController.js";
import { protect, adminOnly } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public routes
router.get("/", getCars);
router.get("/:id", getCarById);

// Admin routes
router.post("/", protect, adminOnly, upload.array("image", 5), createCar);
router.put("/:id", protect, adminOnly, upload.array("image", 5), updateCar);
router.delete("/:id", protect, adminOnly, deleteCar);

export default router;
