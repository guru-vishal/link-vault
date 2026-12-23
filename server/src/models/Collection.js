import mongoose from "mongoose";

const collectionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: [true, "Collection name is required"],
      trim: true,
      minlength: 1,
      maxlength: 100,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    visibility: {
      type: String,
      enum: ["private", "public"],
      default: "private",
    },

    shareId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

collectionSchema.index(
  { shareId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      shareId: { $type: "string" },
    },
  },
);

// A user cannot create two collections with the same name.
collectionSchema.index(
  { user: 1, name: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } },
);

collectionSchema.index({ user: 1, createdAt: -1 });

const Collection = mongoose.model("Collection", collectionSchema);

export default Collection;
