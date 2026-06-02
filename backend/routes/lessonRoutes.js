import express from "express";
import Lesson from "../models/Lesson.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Lesson (protected)
router.post("/", protect, roleMiddleware("Super Admin", "Pastor", "Elder", "admin"), async (req, res) => {
  try {
    const lesson = await Lesson.create(req.body);
    res.status(201).json({ success: true, lesson });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all lessons
router.get("/", async (req, res) => {
  try {
    const lessons = await Lesson.find().sort({ date: -1 });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get individual lesson details
router.get("/:id", async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ message: "Lesson not found" });
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete lesson (protected)
router.delete("/:id", protect, roleMiddleware("Super Admin", "Pastor", "Elder", "admin"), async (req, res) => {
  try {
    await Lesson.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Lesson deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update lesson (protected)
router.put("/:id", protect, roleMiddleware("Super Admin", "Pastor", "Elder", "admin"), async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, lesson });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// --- Sabbath School Lesson Comments & Study Notes ---
import LessonComment from "../models/LessonComment.js";
import LessonNote from "../models/LessonNote.js";
import User from "../models/User.js";

// Post comment
router.post("/:id/comments", protect, async (req, res) => {
  try {
    const { commentText } = req.body;
    if (!commentText) {
      return res.status(400).json({ success: false, message: "Comment content is required" });
    }

    const user = await User.findById(req.user.id);
    const comment = await LessonComment.create({
      lessonId: req.params.id,
      userId: req.user.id,
      userName: user ? user.name : "Member",
      commentText,
    });

    res.status(201).json({ success: true, comment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get comments for lesson
router.get("/:id/comments", async (req, res) => {
  try {
    const comments = await LessonComment.find({ lessonId: req.params.id }).sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get personal note for lesson
router.get("/:id/notes", protect, async (req, res) => {
  try {
    const note = await LessonNote.findOne({
      lessonId: req.params.id,
      userId: req.user.id,
    });
    res.json({ success: true, noteText: note ? note.noteText : "" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Save/update personal note
router.post("/:id/notes", protect, async (req, res) => {
  try {
    const { noteText } = req.body;
    const note = await LessonNote.findOneAndUpdate(
      { lessonId: req.params.id, userId: req.user.id },
      { noteText: noteText || "" },
      { new: true, upsert: true }
    );
    res.json({ success: true, note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
