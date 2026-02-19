import mongoose, { Schema, Document, Types } from "mongoose";

export interface IBookmark extends Document {
  user: Types.ObjectId;
  targetType: "problem" | "subject" | "video" | "resource";
  targetId: Types.ObjectId;
}

const BookmarkSchema = new Schema<IBookmark>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    targetType: {
      type: String,
      enum: ["problem", "subject", "video", "resource"],
      required: true,
    },
    targetId: { type: Schema.Types.ObjectId, required: true },
  },
  { timestamps: true }
);

BookmarkSchema.index({ user: 1, targetType: 1, targetId: 1 }, { unique: true });

export const Bookmark =
  mongoose.models.Bookmark ||
  mongoose.model<IBookmark>("Bookmark", BookmarkSchema);

