import mongoose from "mongoose";

import Collection from "../models/Collection.js";
import Bookmark from "../models/Bookmark.js";
import generateShareId from "../utils/generateShareId.js";

export const createCollection = async (userId, data) => {
    return Collection.create({
        user: userId,
        name: data.name,
        description: data.description || "",
        visibility: "private"
    });
};

export const getCollections = async (userId) => {
    const collections = await Collection.find({ user: userId })
        .sort({ createdAt: -1 })
        .lean();

    const counts = await Bookmark.aggregate([
        {
            $match: {
                user: new mongoose.Types.ObjectId(userId),
                collection: { $ne: null }
            }
        },
        {
            $group: {
                _id: "$collection",
                count: { $sum: 1 }
            }
        }
    ]);

    const countMap = new Map(
        counts.map((item) => [
            item._id.toString(),
            item.count
        ])
    );

    return collections.map((collection) => ({
        ...collection,
        bookmarkCount: countMap.get(collection._id.toString()) || 0
    }));
};

export const getCollectionById = async (userId, collectionId) => {
    if (!mongoose.isValidObjectId(collectionId)) {
        return null;
    }

    const collection = await Collection.findOne({
        _id: collectionId,
        user: userId
    }).lean();

    if (!collection) {
        return null;
    }

    const bookmarkCount = await Bookmark.countDocuments({
        user: userId,
        collection: collectionId
    });

    return {
        ...collection,
        bookmarkCount
    };
};

export const updateCollection = async (
    userId,
    collectionId,
    data
) => {
    if (!mongoose.isValidObjectId(collectionId)) {
        return null;
    }

    const updates = {};

    if (data.name !== undefined) {
        updates.name = data.name;
    }

    if (data.description !== undefined) {
        updates.description = data.description;
    }

    return Collection.findOneAndUpdate(
        {
            _id: collectionId,
            user: userId
        },
        {
            $set: updates
        },
        {
            new: true,
            runValidators: true
        }
    );
};

export const deleteCollection = async (userId, collectionId) => {
    if (!mongoose.isValidObjectId(collectionId)) {
        return null;
    }

    const session = await mongoose.startSession();

    try {
        let deletedCollection = null;

        await session.withTransaction(async () => {
            deletedCollection = await Collection.findOneAndDelete(
                {
                    _id: collectionId,
                    user: userId
                },
                { session }
            );

            if (!deletedCollection) {
                return;
            }

            await Bookmark.updateMany(
                {
                    user: userId,
                    collection: collectionId
                },
                {
                    $set: { collection: null }
                },
                { session }
            );
        });

        return deletedCollection;
    } finally {
        await session.endSession();
    }
};

export const updateCollectionVisibility = async (
    userId,
    collectionId,
    visibility
) => {
    if (!mongoose.isValidObjectId(collectionId)) {
        return null;
    }

    const updates = {
        visibility,
        shareId: visibility === "public"
            ? generateShareId()
            : null
    };

    return Collection.findOneAndUpdate(
        {
            _id: collectionId,
            user: userId
        },
        {
            $set: updates
        },
        {
            new: true,
            runValidators: true
        }
    );
};