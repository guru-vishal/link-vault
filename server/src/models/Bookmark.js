import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: [true, "Bookmark title is required"],
      trim: true,
      minlength: 1,
      maxlength: 200,
    },

    url: {
      type: String,
      required: [true, "Bookmark URL is required"],
      trim: true,
      maxlength: 2048,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },

    domain: {
      type: String,
      trim: true,
      default: "",
    },

    faviconUrl: {
      type: String,
      trim: true,
      default: "",
    },

    collection: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
      default: null,
    },

    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],

    isFavorite: {
      type: Boolean,
      default: false,
    },

    isArchived: {
      type: Boolean,
      default: false,
    },

    readingStatus: {
      type: String,
      enum: ["Unread", "Reading", "Completed"],
      default: "Unread",
    },
  },
  {
    timestamps: true,
    suppressReservedKeysWarning: true,
  },
);

// Frequently used query indexes.
bookmarkSchema.index({ user: 1, createdAt: -1 });

bookmarkSchema.index({ user: 1, isFavorite: 1, createdAt: -1 });

bookmarkSchema.index({ user: 1, isArchived: 1, createdAt: -1 });

bookmarkSchema.index({ user: 1, readingStatus: 1, createdAt: -1 });

bookmarkSchema.index({ user: 1, collection: 1, createdAt: -1 });

bookmarkSchema.index({ user: 1, tags: 1, createdAt: -1 });

const Bookmark = mongoose.model("Bookmark", bookmarkSchema);

export default Bookmark;
