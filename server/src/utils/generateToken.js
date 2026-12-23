import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const generateToken = (userId) => {
    return jwt.sign(
        { userId: userId.toString() },
        env.JWT_SECRET,
        {
            expiresIn: env.JWT_EXPIRES_IN,
            issuer: "linkvault",
            audience: "linkvault-client"
        }
    );
};

export default generateToken;