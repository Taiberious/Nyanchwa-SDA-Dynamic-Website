import mongoose from "mongoose";

const lessonNoteSchema = new mongoose.Schema(
  {
    lessonId: {
      type: String, // String ID matching lesson route param
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    noteText: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to ensure one note per user per lesson
lessonNoteSchema.index({ lessonId: 1, userId: 1 }, { unique: true });

export default mongoose.model("LessonNote", lessonNoteSchema);
