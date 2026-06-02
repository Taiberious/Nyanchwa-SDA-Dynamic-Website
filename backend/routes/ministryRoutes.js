import express from "express";

import {
  getMinistries,
  getMinistryBySlug,
  createMinistry,
  deleteMinistry,
} from "../controllers/ministryController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

import {
  adminOnly,
} from "../middleware/roleMiddleware.js";

const router = express.Router();

// GET ALL
router.get("/", getMinistries);

// GET ONE
router.get("/:slug", getMinistryBySlug);

// CREATE
router.post("/",
  protect,
  adminOnly,
  createMinistry
);

// DELETE
router.delete("/:id",
  protect,
  adminOnly,
  deleteMinistry
);

// --- Ministry Signups & Applications ---
import MinistrySignup from "../models/MinistrySignup.js";
import User from "../models/User.js";

// POST: Join a ministry
router.post("/:id/signup", protect, async (req, res) => {
  try {
    const { phone, statementOfIntent } = req.body;
    if (!statementOfIntent) {
      return res.status(400).json({ success: false, message: "Statement of intent is required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const existing = await MinistrySignup.findOne({
      ministryId: req.params.id,
      userId: req.user.id,
    });
    if (existing) {
      return res.status(400).json({ success: false, message: "You have already applied to join this ministry." });
    }

    const signup = await MinistrySignup.create({
      ministryId: req.params.id,
      userId: req.user.id,
      name: user.name,
      email: user.email,
      phone: phone || "",
      statementOfIntent,
    });

    res.status(201).json({ success: true, signup });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET: View signups for a ministry (Admin/Leader only)
router.get("/:id/signups", protect, adminOnly, async (req, res) => {
  try {
    const signups = await MinistrySignup.find({ ministryId: req.params.id }).sort({ createdAt: -1 });
    res.json({ success: true, signups });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT: Approve or decline a join request (Admin/Leader only)
router.put("/signups/:signupId", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    if (!["approved", "declined"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const signup = await MinistrySignup.findByIdAndUpdate(
      req.params.signupId,
      { status },
      { new: true }
    );
    if (!signup) return res.status(404).json({ success: false, message: "Signup request not found" });

    res.json({ success: true, signup });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;