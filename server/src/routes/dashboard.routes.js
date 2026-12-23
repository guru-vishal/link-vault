import { Router } from "express";

import {
  overview,
  readingStatus,
  activity,
  topTags,
  topCollections,
} from "../controllers/dashboard.controller.js";

import protect from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.get("/overview", overview);
router.get("/reading-status", readingStatus);
router.get("/activity", activity);
router.get("/top-tags", topTags);
router.get("/top-collections", topCollections);

export default router;