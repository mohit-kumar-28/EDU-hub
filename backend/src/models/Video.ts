import mongoose, { Schema, Document, Types } from "mongoose";

export interface IVideo extends Document {
  title: string;
  youtubeId: string;
  subject?: Types.ObjectId;
  playlist?: string;
  tags: string[];
}

const VideoSchema = new Schema<IVideo>(
  {
    title: { type: String, required: true },
    youtubeId: { type: String, required: true },
    subject: { type: Schema.Types.ObjectId, ref: "Subject" },
    playlist: { type: String },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

export const Video =
  mongoose.models.Video || mongoose.model<IVideo>("Video", VideoSchema);

