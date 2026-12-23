import app from "./app.js";
import { env } from "./config/env.js";
import {
    connectDatabase,
    disconnectDatabase
} from "./config/database.js";

let server;

const startServer = async () => {
    try {
        await connectDatabase();

        server = app.listen(env.PORT, () => {
            console.log(
                `LinkVault API running at http://localhost:${env.PORT}`
            );

            console.log(
                `Health check: http://localhost:${env.PORT}/api/health`
            );
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

const shutdown = async (signal) => {
    console.log(`${signal} received. Shutting down...`);

    if (server) {
        server.close(async () => {
            try {
                await disconnectDatabase();
                process.exit(0);
            } catch {
                process.exit(1);
            }
        });
    } else {
        process.exit(0);
    }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();