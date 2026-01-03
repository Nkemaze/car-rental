import express from "express";
import { register, login } from "../controllers/userController.js";

const router = express.Router();
    console.log("Register route hit");
// Auth routes
router.post("/register", register);
router.post("/login", login);

export default router;
