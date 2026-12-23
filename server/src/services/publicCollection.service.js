import Collection from "../models/Collection.js";
import Bookmark from "../models/Bookmark.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const listPublicCollections = async ({
  search = "",
  page = 1,
  limit = 12,
} = {}) => {
  const safePage = Math.max(1, Number.parseInt(page, 10) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number.parseInt(limit, 10) || 12));
  const skip = (safePage - 1) * safeLimit;

  const filter = {
    visibility: "public",
    shareId: { $type: "string" },
  };

  const trimmedSearch = typeof search === "string" ? search.trim() : "";
  if (trimmedSearch) {
    const pattern = new RegExp(escapeRegex(trimmedSearch), "i");
    filter.$or = [{ name: pattern }, { description: pattern }];
  }

  const [collections, total] = await Promise.all([
    Collection.find(filter)
      .select("_id user name description shareId createdAt updatedAt")
      .sort({ updatedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(safeLimit)
      .lean(),
    Collection.countDocuments(filter),
  ]);

  if (collections.length === 0) {
    return {
      collections: [],
      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    };
  }

  const collectionIds = collections.map((collection) => collection._id);
  const counts = await Bookmark.aggregate([
    {
      $match: {
        collection: { $in: collectionIds },
        isArchived: false,
      },
    },
    {
      $group: {
        _id: { collection: "$collection", user: "$user" },
        count: { $sum: 1 },
      },
    },
  ]);

  const countMap = new Map(
    counts.map((entry) => [
      `${entry._id.collection.toString()}:${entry._id.user.toString()}`,
      entry.count,
    ])
  );

  // Never expose the collection owner's internal user ID.
  const publicCollections = collections.map(({ user, ...collection }) => ({
    ...collection,
    bookmarkCount:
      countMap.get(`${collection._id.toString()}:${user.toString()}`) || 0,
  }));

  return {
    collections: publicCollections,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.max(1, Math.ceil(total / safeLimit)),
    },
  };
};

export const getPublicCollectionByShareId = async (shareId) => {
  const collection = await Collection.findOne({
    shareId,
    visibility: "public",
  })
    .select("_id user name description shareId createdAt")
    .lean();

  if (!collection) {
    return null;
  }

  const bookmarks = await Bookmark.find({
    user: collection.user,
    collection: collection._id,
    isArchived: false,
  })
    .select("title url description domain faviconUrl createdAt")
    .sort({ createdAt: -1 })
    .lean();

  // Never expose the collection owner's internal user ID.
  const { user, ...publicCollection } = collection;

  return {
    ...publicCollection,
    bookmarks,
  };
};
