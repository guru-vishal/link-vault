import { randomBytes } from "crypto";

const generateShareId = () => {
    return randomBytes(32).toString("hex");
};

export default generateShareId;