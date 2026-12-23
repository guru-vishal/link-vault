import dotenv from "dotenv";

dotenv.config({
  quiet: process.env.NODE_ENV === "test",
});

const requiredVariables = ["MONGODB_URI", "JWT_SECRET", "CLIENT_URL"];

for (const variable of requiredVariables) {
  if (!process.env[variable]?.trim()) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
}

if (process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters");
}

const port = Number(process.env.PORT || 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid port between 1 and 65535");
}

let clientUrl;

try {
  const parsedUrl = new URL(process.env.CLIENT_URL);

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new Error("CLIENT_URL must use HTTP or HTTPS");
  }

  clientUrl = parsedUrl.origin;
} catch (error) {
  if (error.message === "CLIENT_URL must use HTTP or HTTPS") {
    throw error;
  }

  throw new Error("CLIENT_URL must be a valid URL");
}

const jwtCookieMaxAge = Number(
  process.env.JWT_COOKIE_MAX_AGE_MS || 15 * 60 * 1000,
);

if (!Number.isSafeInteger(jwtCookieMaxAge) || jwtCookieMaxAge <= 0) {
  throw new Error("JWT_COOKIE_MAX_AGE_MS must be a positive integer");
}

export const env = Object.freeze({
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: port,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "15m",
  JWT_COOKIE_MAX_AGE_MS: jwtCookieMaxAge,
  CLIENT_URL: clientUrl,
});
