import { rateLimit } from "express-rate-limit";
import rateLimitKeyGenerator from "../utils/rateLimitKeyGenerator.js";

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: rateLimitKeyGenerator,
  validate: {
    forwardedHeader: false,
  },
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again later.",
    data: null,
  },
});

export default authRateLimiter;
