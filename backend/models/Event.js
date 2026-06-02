import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: String,
    date: String,
    time: String,
    location: String,
    image: String,
  },
  {
    timestamps: true,
  }
);

eventSchema.index({ date: -1 });
eventSchema.index({ createdAt: -1 });

export default mongoose.model("Event", eventSchema);
