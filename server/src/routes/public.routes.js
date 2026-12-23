import express from "express";
import { param, query } from "express-validator";

import {
  getPublicCollection,
  getPublicCollections,
} from "../controllers/public.controller.js";

import {
  validateRequest,
} from "../middleware/validateRequest.js";

const router = express.Router();

router.get(
  "/collections",
  [
    query("search")
      .optional()
      .isString()
      .trim()
      .isLength({ max: 100 })
      .withMessage("Search query must be 100 characters or fewer"),
    query("page")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Page must be a positive integer"),
    query("limit")
      .optional()
      .isInt({ min: 1, max: 50 })
      .withMessage("Limit must be between 1 and 50"),
  ],
  validateRequest,
  getPublicCollections
);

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
