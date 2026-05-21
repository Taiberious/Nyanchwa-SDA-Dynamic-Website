const express = require("express");
const router = express.Router();

const {
  submitPrayer,
  getPrayers,
  deletePrayer,
} = require("../controllers/prayerController");

const { protect } = require("../middleware/authMiddleware");

// Public — anyone can submit a prayer
router.post("/", submitPrayer);

// Protected — only admins can view or delete
router.get("/", protect, getPrayers);
router.delete("/:id", protect, deletePrayer);

module.exports = router;
