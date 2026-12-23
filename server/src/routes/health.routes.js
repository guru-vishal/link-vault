import express from "express";
import mongoose from "mongoose";

const router = express.Router();

router.get("/", (req, res) => {
    const databaseConnected = mongoose.connection.readyState === 1;

    res.status(databaseConnected ? 200 : 503).json({
        success: databaseConnected,
        message: databaseConnected
            ? "LinkVault API is healthy"
            : "Database connection unavailable",

        data: {
            service: "linkvault-api",
            uptimeSeconds: Math.floor(process.uptime()),
            timestamp: new Date().toISOString(),

            database: {
                connected: databaseConnected,
                state: mongoose.connection.readyState,
                database: mongoose.connection.name || null
            }
        }
    });
});

export default router;