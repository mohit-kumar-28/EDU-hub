import { Router } from "express";
import { Subject, SubjectResource } from "../models/Subject";
import { requireAdmin } from "../middleware/authMiddleware";

const router = Router();

router.get("/", async (req, res) => {
  const { q, semester } = req.query as { q?: string; semester?: string };
  const filter: Record<string, unknown> = {};
  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { code: { $regex: q, $options: "i" } },
      { tags: { $regex: q, $options: "i" } },
    ];
  }
  if (semester) {
    filter.semester = Number(semester);
  }

  const subjects = await Subject.find(filter).sort({ semester: 1, title: 1 });
  res.json({ subjects });
});

router.get("/:id", async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  if (!subject) {
    return res.status(404).json({ message: "Subject not found" });
  }

  const resources = await SubjectResource.find({ subject: subject._id });
  res.json({ subject, resources });
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    const { title, code, semester, overview, tags } = req.body;
    const existing = await Subject.findOne({ code });
    if (existing) {
      return res.status(409).json({ message: "Subject code already exists" });
    }
    const subject = await Subject.create({
      title,
      code,
      semester,
      overview,
      tags,
    });
    res.status(201).json({ subject });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create subject" });
  }
});

router.post("/:id/resources", requireAdmin, async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);
    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }
    const { type, title, description, fileUrl, linkUrl } = req.body;
    const resource = await SubjectResource.create({
      subject: subject._id,
      type,
      title,
      description,
      fileUrl,
      linkUrl,
    });
    res.status(201).json({ resource });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create resource" });
  }
});

export const subjectsRouter = router;

