
import { ipKeyGenerator } from "express-rate-limit";

const rateLimitKeyGenerator = (req) => {
  return ipKeyGenerator(req.ip);
};

export default rateLimitKeyGenerator;
