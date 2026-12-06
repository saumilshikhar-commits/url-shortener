import express from "express";
import helmet from "helmet";
import cors from "cors";
import urlRoutes from "./src/routes/urlRoutes.js";
import { redirectToOriginalUrl } from "./src/controllers/urlController.js";
import errorHandler from "./src/middleware/errorHandler.js";
import sanitizeInput from "./src/middleware/sanitizeInput.js";

const app = express();

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Security headers
app.use(helmet());

// Limit incoming request body size
app.use(express.json({ limit: "10kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "10kb",
  })
);

// Reject unsafe request input
app.use(sanitizeInput);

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