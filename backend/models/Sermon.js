import mongoose from "mongoose";

const sermonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    preacher: { type: String, required: true },
    date: { type: String, required: true },
    verse: { type: String },
    thumbnail: { type: String },
    videoUrl: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

sermonSchema.index({ createdAt: -1 });

export default mongoose.model("Sermon", sermonSchema);