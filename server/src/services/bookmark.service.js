
import mongoose from "mongoose";
import Bookmark from "../models/Bookmark.js";
import Collection from "../models/Collection.js";
import Tag from "../models/Tag.js";

import {
  extractMetadata,
  validatePublicUrl,
} from "./metadata.service.js";

// Escape special characters in search strings.
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Validate collection ownership.
const validateCollectionOwnership = async (userId, collectionId) => {
  if (collectionId === null || collectionId === "") {
    return null;
  }

  if (!mongoose.isValidObjectId(collectionId)) {
    const error = new Error("Invalid collection ID");
    error.statusCode = 400;
    throw error;
  }

  const collection = await Collection.findOne({
    _id: collectionId,
    user: userId,
  });

  if (!collection) {
    const error = new Error("Collection not found or access denied");
    error.statusCode = 404;
    throw error;
  }

  return collection._id;
};

// Validate tag ownership.
const validateTagOwnership = async (userId, tagIds = []) => {
  if (!Array.isArray(tagIds)) {
    const error = new Error("Tags must be an array");
    error.statusCode = 400;
    throw error;
  }

  const uniqueIds = [...new Set(tagIds.map(String))];

  if (uniqueIds.some((id) => !mongoose.isValidObjectId(id))) {
    const error = new Error("One or more tag IDs are invalid");
    error.statusCode = 400;
    throw error;
  }

  const tags = await Tag.find({
    _id: { $in: uniqueIds },
    user: userId,
  }).select("_id");

  if (tags.length !== uniqueIds.length) {
    const error = new Error(
      "One or more tags were not found or access was denied"
    );
    error.statusCode = 404;
    throw error;
  }

  return tags.map((tag) => tag._id);
};

// CREATE BOOKMARK
export const createBookmark = async (userId, bookmarkData) => {
  const {
    title,
    url,
    description,
    collection = null,
    tags = [],
  } = bookmarkData;

  // Reject unsafe destinations before creating a bookmark.
  const parsedUrl = await validatePublicUrl(url);

  const collectionId = await validateCollectionOwnership(
    userId,
    collection
  );

  const validatedTags = await validateTagOwnership(userId, tags);

  // Metadata extraction is optional.
  const metadata = await extractMetadata(parsedUrl.href);

  const bookmark = await Bookmark.create({
    user: userId,
    title: title?.trim() || metadata?.title || parsedUrl.hostname,
    url: parsedUrl.href,
    description: description?.trim() || metadata?.description || "",
    domain: metadata?.domain || parsedUrl.hostname,
    faviconUrl: metadata?.faviconUrl || "",
    collection: collectionId,
    tags: validatedTags,
  });

  return bookmark;
};

// GET ALL BOOKMARKS
export const getBookmarks = async (userId, filters = {}) => {
  const {
    search,
    collection,
    tag,
    isFavorite,
    isArchived,
    readingStatus,
    sortBy = "createdAt",
    order = "desc",
    page = 1,
    limit = 10,
  } = filters;

  const currentPage = Math.max(1, Number(page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));
  const skip = (currentPage - 1) * pageSize;

  // Every query is scoped to the authenticated user.
  const filter = {
    user: userId,
  };

  if (search?.trim()) {
    const safeSearch = escapeRegex(search.trim());

    filter.$or = [
      { title: { $regex: safeSearch, $options: "i" } },
      { description: { $regex: safeSearch, $options: "i" } },
      { url: { $regex: safeSearch, $options: "i" } },
      { domain: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (collection) {
    filter.collection = collection;
  }

  if (tag) {
    filter.tags = tag;
  }

  if (isFavorite !== undefined) {
    filter.isFavorite = isFavorite === true || isFavorite === "true";
  }

  if (isArchived !== undefined) {
    filter.isArchived = isArchived === true || isArchived === "true";
  }

  if (readingStatus) {
    filter.readingStatus = readingStatus;
  }

  const allowedSortFields = [
    "createdAt",
    "updatedAt",
    "title",
    "domain",
  ];

  const safeSortBy = allowedSortFields.includes(sortBy)
    ? sortBy
    : "createdAt";

  const sortDirection = order === "asc" ? 1 : -1;

  const [bookmarks, totalBookmarks] = await Promise.all([
    Bookmark.find(filter)
      .sort({ [safeSortBy]: sortDirection, _id: 1 })
      .skip(skip)
      .limit(pageSize)
      .populate("collection", "name")
      .populate("tags", "name color")
      .lean(),

    Bookmark.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalBookmarks / pageSize);

  return {
    bookmarks,
    pagination: {
      currentPage,
      pageSize,
      totalBookmarks,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
};

// GET BOOKMARK BY ID
export const getBookmarkById = async (userId, bookmarkId) => {
  if (!mongoose.isValidObjectId(bookmarkId)) {
    return null;
  }

  return Bookmark.findOne({
    _id: bookmarkId,
    user: userId,
  })
    .populate("collection", "name")
    .populate("tags", "name color");
};

// UPDATE BOOKMARK
export const updateBookmark = async (
  userId,
  bookmarkId,
  updateData
) => {
  if (!mongoose.isValidObjectId(bookmarkId)) {
    return null;
  }

  const allowedFields = [
    "title",
    "url",
    "description",
    "collection",
    "tags",
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      updates[field] = updateData[field];
    }
  }

  // Validate URL and refresh metadata when URL changes.
  if (updates.url !== undefined) {
    const parsedUrl = await validatePublicUrl(updates.url);

    updates.url = parsedUrl.href;

    const metadata = await extractMetadata(parsedUrl.href);

    updates.domain = metadata?.domain || parsedUrl.hostname;
    updates.faviconUrl = metadata?.faviconUrl || "";

    if (updateData.title === undefined) {
      updates.title = metadata?.title || parsedUrl.hostname;
    }

    if (updateData.description === undefined) {
      updates.description = metadata?.description || "";
    }
  }

  if (updates.collection !== undefined) {
    updates.collection = await validateCollectionOwnership(
      userId,
      updates.collection
    );
  }

  if (updates.tags !== undefined) {
    updates.tags = await validateTagOwnership(
      userId,
      updates.tags
    );
  }

  return Bookmark.findOneAndUpdate(
    {
      _id: bookmarkId,
      user: userId,
    },
    {
      $set: updates,
    },
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("collection", "name")
    .populate("tags", "name color");
};

// DELETE BOOKMARK
export const deleteBookmark = async (userId, bookmarkId) => {
  if (!mongoose.isValidObjectId(bookmarkId)) {
    return null;
  }

  return Bookmark.findOneAndDelete({
    _id: bookmarkId,
    user: userId,
  });
};

// UPDATE FAVORITE / ARCHIVE STATUS
export const updateBookmarkField = async (
  userId,
  bookmarkId,
  field,
  value
) => {
  const allowedFields = [
    "isFavorite",
    "isArchived",
    "readingStatus",
  ];

  if (!allowedFields.includes(field)) {
    const error = new Error("Invalid bookmark field");
    error.statusCode = 400;
    throw error;
  }

  if (!mongoose.isValidObjectId(bookmarkId)) {
    return null;
  }

  return Bookmark.findOneAndUpdate(
    {
      _id: bookmarkId,
      user: userId,
    },
    {
      $set: {
        [field]: value,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("collection", "name")
    .populate("tags", "name color");
};

