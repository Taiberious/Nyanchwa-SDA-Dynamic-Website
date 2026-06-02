import mongoose from "mongoose";

const prayerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "Anonymous",
    },
    email: String,
    message: {
      type: String,
      required: true,
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    prayedCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Prayer", prayerSchema);
