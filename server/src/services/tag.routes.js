import { Router } from "express";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../controllers/tag.controller.js";

import {
  createTagValidator,
  updateTagValidator,
  tagIdValidator,
} from "../validators/tag.validator.js";

import { validateRequest } from "../middleware/validateRequest.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.post("/", createTagValidator, validateRequest, create);
router.get("/", getAll);
router.get("/:id", tagIdValidator, validateRequest, getOne);
router.put("/:id", updateTagValidator, validateRequest, update);
router.delete("/:id", tagIdValidator, validateRequest, remove);

export default router;