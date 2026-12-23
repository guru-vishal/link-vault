import express from "express";

import {
  register,
  login,
  getCurrentUser,
  logout,
} from "../controllers/auth.controller.js";

import protect from "../middleware/auth.middleware.js";
import authRateLimiter from "../middleware/authRateLimiter.js";

const router = express.Router();

router.post("/register", authRateLimiter, register);

router.post("/login", authRateLimiter, login);

router.get("/me", protect, getCurrentUser);

router.post("/logout", protect, logout);

export default router;