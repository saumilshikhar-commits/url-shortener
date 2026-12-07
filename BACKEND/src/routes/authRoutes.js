
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
  refreshAccessToken,
} from "../controllers/authController.js";

import {
  loginLimiter,
  registerLimiter,
  refreshLimiter,
} from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/register", registerLimiter, registerUser);

router.post("/login", loginLimiter, loginUser);
router.post("/refresh", refreshLimiter, refreshAccessToken);
router.get("/me", authMiddleware, getCurrentUser);
router.post("/logout", authMiddleware, logoutUser);

export default router;
