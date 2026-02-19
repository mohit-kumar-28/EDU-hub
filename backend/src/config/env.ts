import dotenv from "dotenv";

dotenv.config();

export const env = {
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/csehub",
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  port: Number(process.env.PORT) || 4000,
  openAiKey: process.env.OPENAI_API_KEY || "",
};

