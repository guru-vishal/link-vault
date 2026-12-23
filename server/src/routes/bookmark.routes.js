import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
    create,
    getAll,
    getOne,
    update,
    remove,
    toggleFavorite,
    toggleArchive,
    changeReadingStatus,
    previewMetadata
} from "../controllers/bookmark.controller.js";

import {
    validateCreateBookmark,
    validateUpdateBookmark,
    validateBookmarkId,
    validateBookmarkQuery,
    validateReadingStatus,
    validateBookmarkStatus,
    metadataPreviewValidator,
    getBookmarksValidator
} from "../validators/bookmark.validator.js";

import { validateRequest } from "../middleware/validateRequest.js";

const router = express.Router();

// All bookmark routes require authentication.
router.use(protect);

// CREATE BOOKMARK
router.post(
    "/",
    validateCreateBookmark,
    create
);

// PREVIEW URL METADATA
router.post(
    "/metadata",
    metadataPreviewValidator,
    previewMetadata
);

// GET ALL BOOKMARKS
router.get(
    "/",
    validateBookmarkQuery,
    getAll
);

// GET BOOKMARK BY ID
router.get(
    "/:id",
    validateBookmarkId,
    getOne
);

router.get(
  "/",
  getBookmarksValidator,
  validateRequest,
  getAll
);

// UPDATE BOOKMARK
router.put(
    "/:id",
    validateUpdateBookmark,
    update
);

// DELETE BOOKMARK
router.delete(
    "/:id",
    validateBookmarkId,
    remove
);

// TOGGLE FAVORITE
router.patch(
    "/:id/favorite",
    validateBookmarkStatus,
    toggleFavorite
);

// TOGGLE ARCHIVE
router.patch(
    "/:id/archive",
    validateBookmarkStatus,
    toggleArchive
);

// CHANGE READING STATUS
router.patch(
    "/:id/reading-status",
    validateReadingStatus,
    changeReadingStatus
);

export default router;