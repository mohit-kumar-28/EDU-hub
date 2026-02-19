import { Router } from "express";
import { requireAdmin } from "../middleware/authMiddleware";
import { User } from "../models/User";
import { Subject } from "../models/Subject";
import { DSAProblem } from "../models/DSAProblem";
import { Video } from "../models/Video";

const router = Router();

router.get("/overview", requireAdmin, async (_req, res) => {
  const [users, subjects, problems, videos] = await Promise.all([
    User.countDocuments(),
    Subject.countDocuments(),
    DSAProblem.countDocuments(),
    Video.countDocuments(),
  ]);
  res.json({
    users,
    subjects,
    problems,
    videos,
  });
});

export const adminRouter = router;

