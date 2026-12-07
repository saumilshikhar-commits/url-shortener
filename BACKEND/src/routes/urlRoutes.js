import express from "express";

import {
  createShortUrl,
  getUrlAnalytics,
  deleteShortUrl,
  getMyUrls,
  getClickAnalytics,
  getDashboardStats,
} from "../controllers/urlController.js";

import {
  apiLimiter,
  createUrlLimiter,
} from "../middleware/rateLimiter.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Apply API rate limiting
router.use(apiLimiter);

// Create a short URL
router.post(
  "/create",
  authMiddleware,
  createUrlLimiter,
  createShortUrl
);

// Get all URLs belonging to the logged-in user
router.get("/my-urls", authMiddleware, getMyUrls);

// Get individual URL analytics
router.get("/urls/:shortCode", authMiddleware, getUrlAnalytics);

// Get click analytics
router.get("/urls/:shortCode/clicks", authMiddleware, getClickAnalytics);

// Get dashboard statistics
router.get("/dashboard", authMiddleware, getDashboardStats);

// Delete a short URL
router.delete("/urls/:shortCode", authMiddleware, deleteShortUrl);

export default router;