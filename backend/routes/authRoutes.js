import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendEmail } from "../utils/sendEmail.js";

const router = express.Router();

// REGISTER
// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail.endsWith("@gmail.com")) {
      return res.status(400).json({ message: "Only valid Gmail accounts (@gmail.com) are allowed to register." });
    }

    const cleanName = name ? name.trim() : "";
    if (!cleanName) {
      return res.status(400).json({ message: "Name is required" });
    }

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const strongPassword =
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password);

    if (!strongPassword) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number."
      });
    }

    const exists = await User.findOne({ email: normalizedEmail });
    if (exists) {
      if (!exists.isVerified) {
        const hashed = await bcrypt.hash(password, 12);
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        exists.name = cleanName;
        exists.password = hashed;
        exists.verificationCode = code;
        exists.verificationExpires = Date.now() + 10 * 60 * 1000;
        await exists.save();

        sendEmail(normalizedEmail, "Verify Account", `Code: ${code}`).catch((emailErr) => {
          console.error("Background Nodemailer error:", emailErr.message);
        });

        return res.json({
          success: true,
          message: "Registration updated. Check your email for the verification code."
        });
      }
      return res.status(400).json({ message: "Email already in use" });
    }

    const hashed = await bcrypt.hash(password, 12);
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    const user = await User.create({
      name: cleanName,
      email: normalizedEmail,
      password: hashed,
      role: "member",
      verificationCode: code,
      verificationExpires: Date.now() + 10 * 60 * 1000,
    });

    // Fire and forget email sending to prevent blocking registration
    sendEmail(normalizedEmail, "Verify Account", `Code: ${code}`).catch((emailErr) => {
      console.error("Background Nodemailer error:", emailErr.message);
    });

    res.json({
      success: true,
      message: "Registration successful. Check your email for the verification code."
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// VERIFY EMAIL
router.post("/verify-email", async (req, res) => {
  try {
    const { email, code } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
      verificationCode: code,
      verificationExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid/expired code" });
    }

    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationExpires = undefined;
    await user.save();

    res.json({ success: true, message: "Email verified successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(400).json({ message: "User not found" });

    if (!user.isVerified) {
      return res.status(400).json({ 
        message: `Please verify your email first.`, 
        needsVerification: true,
        email: user.email
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GOOGLE SIGN IN / REGISTER
router.post("/google", async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ success: false, message: "Token is required" });
    }

    const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${token}`);
    const payload = await response.json();

    if (payload.error || payload.error_description) {
      return res.status(400).json({
        success: false,
        message: payload.error_description || "Invalid Google token"
      });
    }

    const { email, name, email_verified } = payload;
    if (!email_verified) {
      return res.status(400).json({ success: false, message: "Google email is not verified" });
    }

    // Find or create user
    let user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      // Create user
      const randomPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
      const hashedPassword = await bcrypt.hash(randomPassword, 12);
      user = await User.create({
        name: name || email.split("@")[0],
        email: email.toLowerCase(),
        password: hashedPassword,
        isVerified: true, // Google already verified this email
        role: "member", // default role
      });
    } else {
      // If user exists but is unverified, make them verified
      if (!user.isVerified) {
        user.isVerified = true;
        await user.save();
      }
    }

    // Generate token
    const jwtToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token: jwtToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified
      },
    });
  } catch (error) {
    console.error("Google auth error:", error);
    res.status(500).json({ success: false, message: "Google Authentication failed" });
  }
});

export default router;