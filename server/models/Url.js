import mongoose from "mongoose";

const clickSchema = new mongoose.Schema(
  {
    timestamp: { type: Date, default: Date.now },
    referrer: { type: String, default: "direct" },
  },
  { _id: false }
);

const urlSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    originalUrl: {
      type: String,
      required: [true, "Original URL is required"],
      trim: true,
    },
    shortCode: {
      type: String,
      required: true,
      unique: true, // enforced at the DB level to avoid race-condition collisions
      index: true,
    },
    clicks: {
      type: Number,
      default: 0,
    },
    clickHistory: {
      type: [clickSchema],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    expiresAt: {
      type: Date,
      default: null, // null = never expires
    },
  },
  { timestamps: true }
);

export default mongoose.model("Url", urlSchema);
