import express from "express";
import Gallery from "../models/Gallery.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Get all gallery items
router.get("/", async (req, res) => {
  try {
    const items = await Gallery.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single gallery item
router.get("/:id", async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add new gallery item (protected - admin / media_team only)
router.post("/", protect, roleMiddleware("admin", "media_team"), async (req, res) => {
  try {
    const { title, image, description } = req.body;
    if (!title || !image) {
      return res.status(400).json({ success: false, message: "Title and Image URL are required" });
    }
    const item = await Gallery.create({ title, image, description });
    res.status(201).json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete gallery item (protected - admin / media_team only)
router.delete("/:id", protect, roleMiddleware("admin", "media_team"), async (req, res) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }
    res.json({ success: true, message: "Gallery item deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
