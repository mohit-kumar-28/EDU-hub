import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { env } from "./config/env";
import { authRouter } from "./modules/auth";
import { subjectsRouter } from "./modules/subjects";
import { dsaRouter } from "./modules/dsa";
import { chatbotRouter } from "./modules/chatbot";
import { mediaRouter } from "./modules/media";
import { progressRouter } from "./modules/progress";
import { adminRouter } from "./modules/admin";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "CSE Hub API is running" });
});

app.use("/api/auth", authRouter);
app.use("/api/subjects", subjectsRouter);
app.use("/api/dsa", dsaRouter);
app.use("/api/chatbot", chatbotRouter);
app.use("/api/media", mediaRouter);
app.use("/api/progress", progressRouter);
app.use("/api/admin", adminRouter);

async function start() {
  try {
    await mongoose.connect(env.mongoUri);
    console.log("Connected to MongoDB");

    app.listen(env.port, () => {
      console.log(`API listening on port ${env.port}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
}

void start();

