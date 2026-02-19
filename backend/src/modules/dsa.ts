import { Router } from "express";
import { DSAProblem, Submission } from "../models/DSAProblem";
import { requireAuth, AuthRequest, requireAdmin } from "../middleware/authMiddleware";

const router = Router();

router.get("/problems", async (req, res) => {
  const { topic, difficulty } = req.query as { topic?: string; difficulty?: string };
  const filter: Record<string, unknown> = {};
  if (topic) filter.topic = topic;
  if (difficulty) filter.difficulty = difficulty;
  const problems = await DSAProblem.find(filter).select(
    "title slug topic difficulty"
  );
  res.json({ problems });
});

router.get("/problems/:slug", async (req, res) => {
  const problem = await DSAProblem.findOne({ slug: req.params.slug });
  if (!problem) {
    return res.status(404).json({ message: "Problem not found" });
  }
  res.json({ problem });
});

router.post("/problems", requireAdmin, async (req, res) => {
  try {
    const existing = await DSAProblem.findOne({ slug: req.body.slug });
    if (existing) {
      return res.status(409).json({ message: "Slug already exists" });
    }
    const problem = await DSAProblem.create(req.body);
    res.status(201).json({ problem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create problem" });
  }
});

router.post("/submit", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { problemSlug, language, code } = req.body as {
      problemSlug?: string;
      language?: "cpp" | "java" | "python";
      code?: string;
    };
    if (!problemSlug || !language || !code) {
      return res
        .status(400)
        .json({ message: "problemSlug, language and code are required" });
    }
    const problem = await DSAProblem.findOne({ slug: problemSlug });
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    let status: "Accepted" | "Wrong Answer" | "Runtime Error" = "Wrong Answer";
    let explanation =
      "This is a mock judge. In a real judge, your code would be compiled and run against hidden test cases.";

    if (code.toLowerCase().includes("return") || code.toLowerCase().includes("print")) {
      status = "Accepted";
      explanation =
        "Mock verdict: Accepted. Your code seems to be producing output. For a real platform, we would now verify it against test cases.";
    }

    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const submission = await Submission.create({
      user: req.user._id,
      problem: problem._id,
      language,
      code,
      status,
    });

    res.json({
      verdict: status,
      explanation,
      submissionId: submission._id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to judge submission" });
  }
});

router.get("/submissions/me", requireAuth, async (req: AuthRequest, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  const submissions = await Submission.find({ user: req.user._id })
    .populate("problem", "title slug topic difficulty")
    .sort({ createdAt: -1 })
    .limit(50);
  res.json({ submissions });
});

export const dsaRouter = router;

