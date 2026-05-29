const router = require("express").Router();
const Lesson = require("../models/Lesson");
const { protect } = require("../middleware/authMiddleware");

// Create Lesson (protected)
router.post("/", protect, async (req, res) => {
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
router.delete("/:id", protect, async (req, res) => {
  try {
    await Lesson.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Lesson deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
