const router = require("express").Router();
const Donation = require("../models/Donation");

// Create/Submit a donation
router.post("/", async (req, res) => {
  try {
    const { name, email, amount, method, type, phone } = req.body;

    // Generate a beautiful, realistic transaction reference
    let transactionId = "";
    if (method === "M-Pesa") {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      let ref = "";
      for (let i = 0; i < 8; i++) {
        ref += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      transactionId = `QE${ref}`; // E.g., QE7T5R8W9 (M-Pesa format)
    } else {
      transactionId = `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    }

    const donation = await Donation.create({
      name,
      email,
      amount,
      method,
      type,
      phone,
      transactionId,
      status: "Completed" // Automated/instant mock confirmation
    });

    res.status(201).json({
      success: true,
      message: `${type} of KSh ${amount} submitted successfully via ${method}!`,
      donation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all donations (for Admin tracking)
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
