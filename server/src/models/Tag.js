import mongoose from "mongoose";

const tagSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Tag name is required"],
      trim: true,
      minlength: 1,
      maxlength: 40,
    },
    color: {
      type: String,
      default: "#64748b",
      match: [/^#(?:[0-9a-fA-F]{3}){1,2}$/, "Invalid tag color"],
    },
  },
  { timestamps: true }
);

// Tag names must be unique per user, ignoring letter case.
tagSchema.index(
  { user: 1, name: 1 },
  {
    unique: true,
    collation: { locale: "en", strength: 2 },
  }
);

tagSchema.index({ user: 1, createdAt: -1 });

const Tag = mongoose.model("Tag", tagSchema);

export default Tag;