const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  method: {
    type: String,
    required: true,
    enum: ["M-Pesa", "Card", "Bank Transfer"],
  },
  type: {
    type: String,
    required: true,
    enum: ["Tithe", "Offering", "Thanksgiving", "Building Fund"],
  },
  phone: {
    type: String,
  },
  transactionId: {
    type: String,
    unique: true,
  },
  status: {
    type: String,
    default: "Completed",
    enum: ["Pending", "Completed", "Failed"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Donation", donationSchema);
