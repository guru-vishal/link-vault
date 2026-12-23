import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
    create,
    getAll,
    getOne,
    update,
    remove,
    changeVisibility
} from "../controllers/collection.controller.js";

import {
    validateCreateCollection,
    validateUpdateCollection,
    validateCollectionId,
    validateVisibility
} from "../validators/collection.validator.js";

const router = express.Router();

router.use(protect);

router.post("/", validateCreateCollection, create);

router.get("/", getAll);

router.get("/:id", validateCollectionId, getOne);

router.put("/:id", validateUpdateCollection, update);

router.delete("/:id", validateCollectionId, remove);

router.patch(
    "/:id/visibility",
    validateVisibility,
    changeVisibility
);

export default router;