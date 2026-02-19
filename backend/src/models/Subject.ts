import mongoose, { Schema, Document, Types } from "mongoose";

export type SubjectResourceType = "note" | "question" | "paper" | "link";

export interface ISubjectResource extends Document {
  subject: Types.ObjectId;
  type: SubjectResourceType;
  title: string;
  description?: string;
  fileUrl?: string;
  linkUrl?: string;
}

export interface ISubject extends Document {
  title: string;
  code: string;
  semester: number;
  overview?: string;
  tags: string[];
}

const SubjectSchema = new Schema<ISubject>(
  {
    title: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    semester: { type: Number, required: true },
    overview: { type: String },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

const SubjectResourceSchema = new Schema<ISubjectResource>(
  {
    subject: { type: Schema.Types.ObjectId, ref: "Subject", required: true },
    type: {
      type: String,
      enum: ["note", "question", "paper", "link"],
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String },
    fileUrl: { type: String },
    linkUrl: { type: String },
  },
  { timestamps: true }
);

export const Subject =
  mongoose.models.Subject || mongoose.model<ISubject>("Subject", SubjectSchema);

export const SubjectResource =
  mongoose.models.SubjectResource ||
  mongoose.model<ISubjectResource>("SubjectResource", SubjectResourceSchema);

