import Collection from "../models/Collection.js";
import Bookmark from "../models/Bookmark.js";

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