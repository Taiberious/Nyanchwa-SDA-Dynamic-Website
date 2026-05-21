const express = require("express");
const router = express.Router();

const {
  createSermon,
  getSermons,
  getSermon,
  updateSermon,
  deleteSermon,
} = require("../controllers/sermonController");

const { protect } = require("../middleware/authMiddleware");

// Public
router.get("/", getSermons);
router.get("/:id", getSermon);

// Protected (admin only)
router.post("/", protect, createSermon);
router.put("/:id", protect, updateSermon);
router.delete("/:id", protect, deleteSermon);

module.exports = router;
