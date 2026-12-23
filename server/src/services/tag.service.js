import mongoose from "mongoose";
import Tag from "../models/Tag.js";
import Bookmark from "../models/Bookmark.js";

export const createTag = async (userId, tagData) => {
  return Tag.create({
    user: userId,
    name: tagData.name,
    color: tagData.color || "#64748b",
  });
};

export const getTags = async (userId) => {
  const [tags, counts] = await Promise.all([
    Tag.find({ user: userId }).sort({ name: 1 }).lean(),

    Bookmark.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(userId) } },
      { $unwind: "$tags" },
      {
        $group: {
          _id: "$tags",
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  const countMap = new Map(
    counts.map((item) => [item._id.toString(), item.count])
  );

  return tags.map((tag) => ({
    ...tag,
    bookmarkCount: countMap.get(tag._id.toString()) || 0,
  }));
};

export const getTagById = async (userId, tagId) => {
  return Tag.findOne({ _id: tagId, user: userId });
};

export const updateTag = async (userId, tagId, updates) => {
  return Tag.findOneAndUpdate(
    { _id: tagId, user: userId },
    { $set: updates },
    { new: true, runValidators: true }
  );
};

export const deleteTag = async (userId, tagId) => {
  const session = await mongoose.startSession();

  try {
    let deletedTag = null;

    await session.withTransaction(async () => {
      deletedTag = await Tag.findOneAndDelete(
        { _id: tagId, user: userId },
        { session }
      );

      if (!deletedTag) return;

      await Bookmark.updateMany(
        { user: userId, tags: tagId },
        { $pull: { tags: tagId } },
        { session }
      );
    });

    return deletedTag;
  } finally {
    await session.endSession();
  }
};