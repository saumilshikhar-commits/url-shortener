
import express from "express";

import {
  createShortUrl,
  redirectToOriginalUrl,
  getUrlAnalytics,
  deleteShortUrl,
} from "../controllers/urlController.js";

import {
  apiLimiter,
  createUrlLimiter,
} from "../middleware/rateLimiter.js";

const router = express.Router();

// Apply general rate limiting to all API routes
router.use(apiLimiter);

// Create a shortened URL (additional stricter limit)
router.post("/create", createUrlLimiter, createShortUrl);

// Get URL analytics
router.get("/urls/:shortCode", getUrlAnalytics);

// Delete a shortened URL
router.delete("/urls/:shortCode", deleteShortUrl);

// Redirect to original URL
router.get("/:shortCode", redirectToOriginalUrl);

export default router;
