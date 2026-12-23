import { env } from "../config/env.js";

const allowedOrigins = new Set([
  env.CLIENT_URL,
  ...(env.NODE_ENV === "development"
    ? [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
      ]
    : []),
]);

const csrfProtection = (req, res, next) => {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (safeMethods.includes(req.method)) {
    return next();
  }

  const origin = req.get("Origin");

  // Allow requests without Origin only in test environments.
  if (!origin && env.NODE_ENV === "test") {
    return next();
  }

  if (!origin || !allowedOrigins.has(origin)) {
    return res.status(403).json({
      success: false,
      message: "Request origin is not allowed",
      data: null,
    });
  }

  next();
};

export default csrfProtection;