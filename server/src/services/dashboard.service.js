import mongoose from "mongoose";

import Bookmark from "../models/Bookmark.js";
import Collection from "../models/Collection.js";
import Tag from "../models/Tag.js";

export const getOverview = async (userId) => {
  const userObjectId = new mongoose.Types.ObjectId(userId);

  const [
    totalBookmarks,
    totalCollections,
    totalTags,
    favoriteBookmarks,
    archivedBookmarks,
    readingStats,
  ] = await Promise.all([
    Bookmark.countDocuments({ user: userId }),
    Collection.countDocuments({ user: userId }),
    Tag.countDocuments({ user: userId }),
    Bookmark.countDocuments({
      user: userId,
      isFavorite: true,
    }),
    Bookmark.countDocuments({
      user: userId,
      isArchived: true,
    }),
    Bookmark.aggregate([
      { $match: { user: userObjectId } },
      {
        $group: {
          _id: "$readingStatus",
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  const readingStatus = {
    Unread: 0,
    Reading: 0,
    Completed: 0,
  };

  for (const item of readingStats) {
    readingStatus[item._id] = item.count;
  }

  return {
    totalBookmarks,
    totalCollections,
    totalTags,
    favoriteBookmarks,
    archivedBookmarks,
    activeBookmarks: totalBookmarks - archivedBookmarks,
    readingStatus,
  };
};

export const getReadingStatusDistribution = async (userId) => {
  const results = await Bookmark.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        isArchived: false,
      },
    },
    {
      $group: {
        _id: "$readingStatus",
        count: { $sum: 1 },
      },
    },
  ]);

  const distribution = {
    Unread: 0,
    Reading: 0,
    Completed: 0,
  };

  for (const item of results) {
    distribution[item._id] = item.count;
  }

  return Object.entries(distribution).map(([status, count]) => ({
    status,
    count,
  }));
};

export const getBookmarkActivity = async (userId, days = 30) => {
  const safeDays = Math.min(90, Math.max(7, Number(days) || 30));

  const startDate = new Date();
  startDate.setUTCHours(0, 0, 0, 0);
  startDate.setUTCDate(startDate.getUTCDate() - (safeDays - 1));

  const results = await Bookmark.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$createdAt",
            timezone: "UTC",
          },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const countMap = new Map(
    results.map((item) => [item._id, item.count])
  );

  return Array.from({ length: safeDays }, (_, index) => {
    const date = new Date(startDate);
    date.setUTCDate(startDate.getUTCDate() + index);

    const dateKey = date.toISOString().slice(0, 10);

    return {
      date: dateKey,
      count: countMap.get(dateKey) || 0,
    };
  });
};

export const getTopTags = async (userId, limit = 5) => {
  const safeLimit = Math.min(10, Math.max(1, Number(limit) || 5));

  return Bookmark.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
      },
    },
    { $unwind: "$tags" },
    {
      $group: {
        _id: "$tags",
        bookmarkCount: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: Tag.collection.name,
        localField: "_id",
        foreignField: "_id",
        as: "tag",
      },
    },
    { $unwind: "$tag" },
    {
      $match: {
        "tag.user": new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $project: {
        _id: "$tag._id",
        name: "$tag.name",
        color: "$tag.color",
        bookmarkCount: 1,
      },
    },
    { $sort: { bookmarkCount: -1, name: 1 } },
    { $limit: safeLimit },
  ]);
};

export const getTopCollections = async (userId, limit = 5) => {
  const safeLimit = Math.min(10, Math.max(1, Number(limit) || 5));

  return Bookmark.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        collection: { $ne: null },
      },
    },
    {
      $group: {
        _id: "$collection",
        bookmarkCount: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: Collection.collection.name,
        localField: "_id",
        foreignField: "_id",
        as: "collection",
      },
    },
    { $unwind: "$collection" },
    {
      $match: {
        "collection.user": new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $project: {
        _id: "$collection._id",
        name: "$collection.name",
        visibility: "$collection.visibility",
        bookmarkCount: 1,
      },
    },
    { $sort: { bookmarkCount: -1, name: 1 } },
    { $limit: safeLimit },
  ]);
};