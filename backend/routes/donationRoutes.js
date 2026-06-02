import express from "express";
import { protect, authMiddleware } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import Donation from "../models/Donation.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Public: Log/Save a new donation transaction (tithe, offering, etc.)
router.post("/", async (req, res) => {
  try {
    const { name, email, amount, type, method, phone } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: "Valid donation amount is required" });
    }

    // Try to get user ID if token is sent
    let donatedBy = undefined;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        donatedBy = decoded.id;
      } catch (err) {
        // Ignore token decode failure for public giving
      }
    }

    const donation = await Donation.create({
      name: name || "Anonymous",
      email,
      amount,
      type: type || "General Offering",
      method: method || "cash",
      phone,
      donatedBy,
    });

    res.status(201).json({
      success: true,
      message: "Thank you! Your contribution has been recorded.",
      donation,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Admin/Treasurer/Pastor/Elder: View all donations (for reports and dashboards)
router.get("/", protect, roleMiddleware("Super Admin", "Treasurer", "Pastor", "Elder", "admin"), async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.status(200).json(donations);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// M-PESA STK PUSH (Integrates Safaricom Daraja API with Graceful Simulation Fallback)
import { mpesaStkPush } from "../services/mpesaService.js";

router.post("/stkpush", async (req, res) => {
  try {
    const { amount, phone, name, email, type } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: "Valid donation amount is required" });
    }

    // Try to get user ID if token is sent
    let donatedBy = undefined;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        donatedBy = decoded.id;
      } catch (err) {
        // Ignore token decode failure
      }
    }

    // Format phone number to Safaricom standard (2547xxxxxxxx or 2541xxxxxxxx)
    let formattedPhone = phone ? phone.trim().replace(/\+/g, "") : "";
    if (formattedPhone.startsWith("0")) {
      formattedPhone = "254" + formattedPhone.substring(1);
    } else if (formattedPhone.startsWith("7") || formattedPhone.startsWith("1")) {
      formattedPhone = "254" + formattedPhone;
    }

    let stkPushed = false;
    const key = process.env.MPESA_CONSUMER_KEY;
    const secret = process.env.MPESA_CONSUMER_SECRET;
    const passkey = process.env.MPESA_PASSKEY;

    // Trigger real M-Pesa push if configured, otherwise fallback to simulation
    if (key && key !== "your_key" && secret && secret !== "your_secret" && passkey && passkey !== "your_passkey") {
      try {
        await mpesaStkPush({
          phone: formattedPhone,
          amount: Number(amount),
          accountReference: type || "Tithe",
          transactionDesc: `${type || "Offering"} Contribution`,
        });
        stkPushed = true;
      } catch (err) {
        console.error("Real Safaricom push failed:", err.message);
        if (process.env.NODE_ENV === "production") {
          return res.status(502).json({ success: false, message: "M-Pesa payment processing failed. Please try again later." });
        }
      }
    } else {
      if (process.env.NODE_ENV === "production") {
        return res.status(503).json({ success: false, message: "M-Pesa gateway configuration error. Live payment is currently unavailable." });
      }
    }

    // Save transaction in database
    const donation = await Donation.create({
      name: name || "Anonymous",
      email,
      amount: Number(amount),
      type: type || "Tithe",
      method: "M-Pesa",
      phone: formattedPhone || phone,
      donatedBy,
      status: stkPushed ? "pending" : "completed",
    });

    res.status(200).json({
      success: true,
      message: stkPushed
        ? "M-Pesa payment initiated. Please check your phone for the Safaricom STK prompt."
        : "Simulated Safaricom STK prompt authorized! Your contribution has been recorded in the database.",
      donation,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/callback", async (req, res) => {
  try {
    console.log("M-Pesa Callback:", req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;