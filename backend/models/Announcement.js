import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["Urgent", "Regular", "Hospital", "Event"],
    default: "Regular",
  },
  pinned: {
    type: Boolean,
    default: false,
  },
  expiryDate: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

announcementSchema.index({ pinned: -1, createdAt: -1 });

export default mongoose.model("Announcement", announcementSchema);
