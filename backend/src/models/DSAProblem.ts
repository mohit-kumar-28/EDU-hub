import mongoose, { Schema, Document, Types } from "mongoose";

export type DSATopic =
  | "Arrays"
  | "Strings"
  | "Linked List"
  | "Stack & Queue"
  | "Trees"
  | "Graphs"
  | "Dynamic Programming";

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface IDSAProblem extends Document {
  title: string;
  slug: string;
  topic: DSATopic;
  difficulty: Difficulty;
  statement: string;
  examples?: string;
  constraints?: string;
  editorial?: string;
  starterCode: {
    cpp?: string;
    java?: string;
    python?: string;
  };
}

export interface ISubmission extends Document {
  user: Types.ObjectId;
  problem: Types.ObjectId;
  language: "cpp" | "java" | "python";
  code: string;
  status: "Accepted" | "Wrong Answer" | "Runtime Error";
  createdAt: Date;
}

const DSAProblemSchema = new Schema<IDSAProblem>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    topic: { type: String, required: true },
    difficulty: { type: String, required: true },
    statement: { type: String, required: true },
    examples: { type: String },
    constraints: { type: String },
    editorial: { type: String },
    starterCode: {
      cpp: { type: String },
      java: { type: String },
      python: { type: String },
    },
  },
  { timestamps: true }
);

const SubmissionSchema = new Schema<ISubmission>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    problem: { type: Schema.Types.ObjectId, ref: "DSAProblem", required: true },
    language: { type: String, required: true },
    code: { type: String, required: true },
    status: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const DSAProblem =
  mongoose.models.DSAProblem ||
  mongoose.model<IDSAProblem>("DSAProblem", DSAProblemSchema);

export const Submission =
  mongoose.models.Submission ||
  mongoose.model<ISubmission>("Submission", SubmissionSchema);

