import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { sendEmail } from "../services/emailService.js";
import { sendSMS } from "../services/smsService.js";
import User from "../models/User.js";

const router = express.Router();

// Send an Email, SMS, or Both to a list of recipients or all members (Public or Protected)
router.post("/send", protect, async (req, res) => {
    try {
        const { recipientType, recipients, subject, message, method } = req.body;
        // method: "email", "sms", or "both"

        let targetEmails = [];
        let targetPhones = [];

        if (recipientType === "all_members") {
            const users = await User.find().select("email phone");
            targetEmails = users.map(u => u.email).filter(Boolean);
            targetPhones = users.map(u => u.phone).filter(Boolean);
        } else if (recipientType === "custom") {
            if (Array.isArray(recipients)) {
                recipients.forEach(r => {
                    if (r.includes("@")) {
                        targetEmails.push(r.trim());
                    } else {
                        targetPhones.push(r.trim());
                    }
                });
            } else if (typeof recipients === "string") {
                const parts = recipients.split(",").map(p => p.trim());
                parts.forEach(p => {
                    if (p.includes("@")) {
                        targetEmails.push(p);
                    } else {
                        targetPhones.push(p);
                    }
                });
            }
        }

        // 1. Send Emails
        if (method === "email" || method === "both") {
            for (const email of targetEmails) {
                try {
                    await sendEmail({
                        to: email,
                        subject: subject || "Notification from Nyanchwa Adventist Mission Hospital Church",
                        message: message
                    });
                } catch (emailErr) {
                    console.error(`Failed to send email to ${email}:`, emailErr.message);
                }
            }
        }

        // 2. Send SMS
        if (method === "sms" || method === "both") {
            for (const phone of targetPhones) {
                try {
                    await sendSMS(phone, `${subject ? subject + ": " : ""}${message}`);
                } catch (smsErr) {
                    console.error(`Failed to send SMS to ${phone}:`, smsErr.message);
                }
            }
        }

        return res.status(200).json({
            success: true,
            message: `Successfully processed communication. Sent to ${targetEmails.length} email(s) and ${targetPhones.length} phone number(s).`
        });
    } catch (error) {
        console.error("Communication routing error:", error);
        return res.status(500).json({ success: false, message: "Internal server communication error." });
    }
});

export default router;
