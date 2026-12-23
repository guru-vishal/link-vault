import express from "express";
import { param } from "express-validator";

import {
  getPublicCollection,
} from "../controllers/public.controller.js";

import {
  validateRequest,
} from "../middleware/validateRequest.js";

const router = express.Router();

router.get(
  "/collections/:shareId",
  [
    param("shareId")
      .matches(/^[a-f0-9]{64}$/i)
      .withMessage("Invalid share link"),
  ],
  validateRequest,
  getPublicCollection
);

export default router;