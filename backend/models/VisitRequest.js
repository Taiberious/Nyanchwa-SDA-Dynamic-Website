import mongoose from "mongoose";

const visitRequestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    visitDate: {
      type: Date,
      required: true,
    },
    adults: {
      type: Number,
      default: 1,
    },
    children: {
      type: Number,
      default: 0,
    },
    specialNeeds: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

// Optimize sorting by expected visit dates
visitRequestSchema.index({ visitDate: 1 });

export default mongoose.model("VisitRequest", visitRequestSchema);
