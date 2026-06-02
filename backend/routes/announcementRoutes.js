import express from "express";
import Announcement from "../models/Announcement.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Announcement (protected)
router.post("/", protect, roleMiddleware("Super Admin", "Pastor", "Elder", "admin"), async (req, res) => {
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
router.delete("/:id", protect, roleMiddleware("Super Admin", "Pastor", "Elder", "admin"), async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update announcement (protected)
router.put("/:id", protect, roleMiddleware("Super Admin", "Pastor", "Elder", "admin"), async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, announcement });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

import NewsletterSubscription from "../models/NewsletterSubscription.js";

// Subscribe to weekly Friday Bulletin
router.post("/subscribe", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await NewsletterSubscription.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(400).json({ success: false, message: "This email is already subscribed to the Friday Bulletin." });
    }

    await NewsletterSubscription.create({ email: normalizedEmail });
    res.status(201).json({ success: true, message: "Successfully subscribed to the weekly Friday Bulletin!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
