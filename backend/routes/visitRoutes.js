import express from "express";
import VisitRequest from "../models/VisitRequest.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Submit a visit request (Public)
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, visitDate, adults, children, specialNeeds } = req.body;
    if (!name || !email || !phone || !visitDate) {
      return res.status(400).json({ success: false, message: "Missing required fields." });
    }
    const newVisit = new VisitRequest({
      name,
      email,
      phone,
      visitDate,
      adults,
      children,
      specialNeeds
    });
    await newVisit.save();
    return res.status(201).json({ success: true, visit: newVisit });
  } catch (error) {
    console.error("Error creating visit request:", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
});

// Get all visit requests (Leadership)
router.get("/", protect, roleMiddleware("Super Admin", "Pastor", "admin", "elder", "Pastor", "Elder", "event_coordinator", "event_organizer"), async (req, res) => {
  try {
    const visits = await VisitRequest.find().sort({ visitDate: 1 });
    return res.status(200).json(visits);
  } catch (error) {
    console.error("Error fetching visit requests:", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
});

// Delete a visit request (Leadership)
router.delete("/:id", protect, roleMiddleware("Super Admin", "Pastor", "admin", "elder", "Pastor", "Elder", "event_coordinator", "event_organizer"), async (req, res) => {
  try {
    await VisitRequest.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: "Visit request deleted." });
  } catch (error) {
    console.error("Error deleting visit request:", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
});

export default router;
