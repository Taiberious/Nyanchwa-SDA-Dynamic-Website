import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "Anonymous",
    },

    email: {
      type: String,
    },

    amount: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      default: "General Offering",
    },

    method: {
      type: String,
      default: "cash",
    },

    phone: {
      type: String,
    },

    donatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

donationSchema.index({ createdAt: -1 });
donationSchema.index({ donatedBy: 1 });

export default mongoose.model("Donation", donationSchema);