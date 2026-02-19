import { Router } from "express";
import { Video } from "../models/Video";
import { requireAdmin } from "../middleware/authMiddleware";

const router = Router();

router.get("/videos", async (req, res) => {
  const { q, subject } = req.query as { q?: string; subject?: string };
  const filter: Record<string, unknown> = {};
  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { tags: { $regex: q, $options: "i" } },
    ];
  }
  if (subject) {
    filter.subject = subject;
  }
  const videos = await Video.find(filter).sort({ createdAt: -1 }).limit(50);
  res.json({ videos });
});

router.post("/videos", requireAdmin, async (req, res) => {
  try {
    const video = await Video.create(req.body);
    res.status(201).json({ video });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create video" });
  }
});

export const mediaRouter = router;

