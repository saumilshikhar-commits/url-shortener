import express from "express";
import helmet from "helmet";
import cors from "cors";
import urlRoutes from "./src/routes/urlRoutes.js";
import { redirectToOriginalUrl } from "./src/controllers/urlController.js";
import errorHandler from "./src/middleware/errorHandler.js";
import sanitizeInput from "./src/middleware/sanitizeInput.js";
import authRoutes from "./src/routes/authRoutes.js";

const app = express();

// CORS configuration
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
];

app.use(cors({
  origin: allowedOrigins,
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

app.use("/api/auth", authRoutes);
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