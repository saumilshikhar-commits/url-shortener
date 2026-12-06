import express from "express";
import urlRoutes from "./src/routes/urlRoutes.js";
import { redirectToOriginalUrl } from "./src/controllers/urlController.js";
import errorHandler from "./src/middleware/errorHandler.js";

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api", urlRoutes);
// Redirect short URLs
app.get("/:shortCode", redirectToOriginalUrl);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "URL Shortener API is running!",
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

export default app;