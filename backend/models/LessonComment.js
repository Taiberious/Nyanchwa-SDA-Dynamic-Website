import mongoose from "mongoose";

const lessonCommentSchema = new mongoose.Schema(
  {
    lessonId: {
      type: String, // Stored as lesson ID string matching frontend route param
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    commentText: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("LessonComment", lessonCommentSchema);
