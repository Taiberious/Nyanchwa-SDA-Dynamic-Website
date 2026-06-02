import mongoose from "mongoose";

const ministrySignupSchema = new mongoose.Schema(
  {
    ministryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ministry",
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      default: "",
    },
    statementOfIntent: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "declined"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate pending or active signups for the same user in the same department
ministrySignupSchema.index({ ministryId: 1, userId: 1 }, { unique: true });

export default mongoose.model("MinistrySignup", ministrySignupSchema);
