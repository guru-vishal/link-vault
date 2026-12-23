import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import User from "../models/User.js";

const protect = async (req, res, next) => {
    try {
        const token = req.cookies?.accessToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required",
                data: null
            });
        }

        const decoded = jwt.verify(token, env.JWT_SECRET, {
            issuer: "linkvault",
            audience: "linkvault-client"
        });

        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account no longer exists",
                data: null
            });
        }

        req.user = user;

        next();
    } catch (error) {
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired authentication token",
                data: null
            });
        }

        next(error);
    }
};

export default protect;