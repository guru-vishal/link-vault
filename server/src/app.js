import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

import { env } from "./config/env.js";

import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import bookmarkRoutes from "./routes/bookmark.routes.js";
import collectionRoutes from "./routes/collection.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import tagRoutes from "./routes/tag.routes.js";
import publicRoutes from "./routes/public.routes.js";

import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import csrfProtection from "./middleware/csrfProtection.js";

import rateLimitKeyGenerator from "./utils/rateLimitKeyGenerator.js";

import { connectDatabase } from "./config/database.js";

const app = express();

app.set("trust proxy", 1);

// Only allow local frontend origins during development.
const allowedOrigins = new Set([
  env.CLIENT_URL,
  ...(env.NODE_ENV === "development"
    ? ["http://localhost:5173", "http://127.0.0.1:5173"]
    : []),
]);

// Security headers
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without Origin headers.
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }

      // Requests from unapproved browser origins receive no CORS permission.
      return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// General API rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: rateLimitKeyGenerator,
  validate: {
    forwardedHeader: false,
  },
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
    data: null,
  },
});

app.use("/api", apiLimiter);

// Request parsing
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());

app.use("/api", csrfProtection);

// Ensure MongoDB is connected before handling API requests.
app.use("/api", async (req, res, next) => {
  try {
    await connectDatabase();
    next();
  } catch {
    return res.status(503).json({
      success: false,
      message: "Database temporarily unavailable.",
      data: null,
    });
  }
});

// API routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/public", publicRoutes);

// Unknown routes
app.use(notFound);

// Centralized error handler
app.use(errorHandler);

export default app;
