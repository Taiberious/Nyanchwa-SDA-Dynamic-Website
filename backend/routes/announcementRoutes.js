const router = require("express").Router();
const Announcement = require("../models/Announcement");
const { protect } = require("../middleware/authMiddleware");

// Create Announcement (protected)
router.post("/", protect, async (req, res) => {
  try {
    const announcement = await Announcement.create(req.body);
    res.status(201).json({ success: true, announcement });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all active announcements (active notice board)
router.get("/", async (req, res) => {
  try {
    // Sort pinned ones to the top first, then latest created
    const announcements = await Announcement.find().sort({ pinned: -1, createdAt: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete announcement (protected)
router.delete("/:id", protect, async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
