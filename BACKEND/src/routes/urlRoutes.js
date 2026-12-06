
import express from "express";

import {
  createShortUrl,
  redirectToOriginalUrl,
  getUrlAnalytics,
  deleteShortUrl
} from "../controllers/urlController.js";

const router = express.Router();

// Create a shortened URL
router.post("/create", createShortUrl);

// Get URL analytics
router.get("/urls/:shortCode", getUrlAnalytics);

// Delete a shortened URL
router.delete("/urls/:shortCode", deleteShortUrl);

// Redirect to original URL
router.get("/:shortCode", redirectToOriginalUrl);

export default router;
