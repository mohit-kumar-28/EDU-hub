import { Router } from "express";
import { AuthRequest, requireAuth } from "../middleware/authMiddleware";
import { Bookmark } from "../models/Bookmark";
import { Submission } from "../models/DSAProblem";

const router = Router();

router.post("/bookmarks/toggle", requireAuth, async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });
  const { targetType, targetId } = req.body as {
    targetType?: "problem" | "subject" | "video" | "resource";
    targetId?: string;
  };
  if (!targetType || !targetId) {
    return res.status(400).json({ message: "targetType and targetId required" });
  }
  const existing = await Bookmark.findOne({
    user: req.user._id,
    targetType,
    targetId,
  });
  if (existing) {
    await existing.deleteOne();
    return res.json({ bookmarked: false });
  }
  await Bookmark.create({
    user: req.user._id,
    targetType,
    targetId,
  });
  return res.json({ bookmarked: true });
});

router.get("/bookmarks/me", requireAuth, async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });
  const bookmarks = await Bookmark.find({ user: req.user._id }).sort({
    createdAt: -1,
  });
  res.json({ bookmarks });
});

router.get("/stats/dsa", requireAuth, async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });
  const stats = await Submission.aggregate([
    { $match: { user: req.user._id, status: "Accepted" } },
    {
      $lookup: {
        from: "dsaproblems",
        localField: "problem",
        foreignField: "_id",
        as: "problem",
      },
    },
    { $unwind: "$problem" },
    {
      $group: {
        _id: "$problem.topic",
        count: { $sum: 1 },
      },
    },
  ]);
  res.json({ stats });
});

export const progressRouter = router;

