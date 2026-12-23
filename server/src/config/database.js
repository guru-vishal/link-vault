import mongoose from "mongoose";
import { env } from "./env.js";

let connectionPromise = null;

mongoose.connection.on("disconnected", () => {
  connectionPromise = null;
});

export const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  mongoose.set("strictQuery", true);

  connectionPromise = mongoose
    .connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    })
    .then(() => {
      console.log(
        `MongoDB connected successfully: ${mongoose.connection.name}`,
      );

      return mongoose.connection;
    })
    .catch((error) => {
      connectionPromise = null;

      console.error("MongoDB connection failed:", error.name);

      throw error;
    });

  return connectionPromise;
};

export const disconnectDatabase = async () => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("MongoDB disconnected successfully");
    }

    connectionPromise = null;
  } catch (error) {
    connectionPromise = null;
    console.error("MongoDB disconnection failed:", error.name);
    throw error;
  }
};
