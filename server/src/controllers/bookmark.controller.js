import {
  createBookmark,
  getBookmarks,
  getBookmarkById,
  updateBookmark,
  deleteBookmark,
  updateBookmarkField,
} from "../services/bookmark.service.js";

// CREATE BOOKMARK
export const create = async (req, res, next) => {
  try {
    const bookmark = await createBookmark(req.user._id, req.body);

    return res.status(201).json({
      success: true,
      message: "Bookmark created successfully",
      data: { bookmark },
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL BOOKMARKS
export const getAll = async (req, res, next) => {
  try {
    const result = await getBookmarks(req.user._id, req.query);

    return res.status(200).json({
      success: true,
      message: "Bookmarks retrieved successfully",
      data: {
        bookmarks: result.bookmarks,
        pagination: result.pagination,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET BOOKMARK BY ID
export const getOne = async (req, res, next) => {
  try {
    const bookmark = await getBookmarkById(req.user._id, req.params.id);

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Bookmark retrieved successfully",
      data: { bookmark },
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE BOOKMARK
export const update = async (req, res, next) => {
  try {
    const bookmark = await updateBookmark(
      req.user._id,
      req.params.id,
      req.body,
    );

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Bookmark updated successfully",
      data: { bookmark },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE BOOKMARK
export const remove = async (req, res, next) => {
  try {
    const bookmark = await deleteBookmark(req.user._id, req.params.id);

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Bookmark deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

// TOGGLE FAVORITE
export const toggleFavorite = async (req, res, next) => {
  try {
    const bookmark = await getBookmarkById(req.user._id, req.params.id);

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found",
        data: null,
      });
    }

    const updatedBookmark = await updateBookmarkField(
      req.user._id,
      req.params.id,
      "isFavorite",
      !bookmark.isFavorite,
    );

    return res.status(200).json({
      success: true,
      message: "Favorite status updated successfully",
      data: { bookmark: updatedBookmark },
    });
  } catch (error) {
    next(error);
  }
};

// TOGGLE ARCHIVE
export const toggleArchive = async (req, res, next) => {
  try {
    const bookmark = await getBookmarkById(req.user._id, req.params.id);

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found",
        data: null,
      });
    }

    const updatedBookmark = await updateBookmarkField(
      req.user._id,
      req.params.id,
      "isArchived",
      !bookmark.isArchived,
    );

    return res.status(200).json({
      success: true,
      message: "Archive status updated successfully",
      data: { bookmark: updatedBookmark },
    });
  } catch (error) {
    next(error);
  }
};

// CHANGE READING STATUS
export const changeReadingStatus = async (req, res, next) => {
  try {
    const bookmark = await updateBookmarkField(
      req.user._id,
      req.params.id,
      "readingStatus",
      req.body.readingStatus,
    );

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reading status updated successfully",
      data: { bookmark },
    });
  } catch (error) {
    next(error);
  }
};

import { extractMetadata } from "../services/metadata.service.js";

export const previewMetadata = async (req, res, next) => {
  try {
    const metadata = await extractMetadata(req.body.url);

    if (!metadata) {
      return res.status(422).json({
        success: false,
        message: "Unable to extract metadata from this URL",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Metadata retrieved successfully",
      data: { metadata },
    });
  } catch (error) {
    next(error);
  }
};
