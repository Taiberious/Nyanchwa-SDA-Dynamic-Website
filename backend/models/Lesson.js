import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  _id: {
    type: String,
    default: () => new mongoose.Types.ObjectId().toString(),
  },
  title: {
    type: String,
    required: true,
  },
  quarter: {
    type: String,
    required: true, // e.g. "Q2 2026"
  },
  memoryVerse: {
    type: String,
    required: true,
  },
  memoryVerseReference: {
    type: String,
    required: true, // e.g. "Romans 6:23"
  },
  studyGuide: {
    type: String,
    required: true, // Text study description
  },
  discussionQuestions: {
    type: [String],
    default: [],
  },
  pdfLink: {
    type: String,
  },
  date: {
    type: String,
    required: true, // e.g. "2026-05-23"
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

lessonSchema.index({ date: -1 });

export default mongoose.model("Lesson", lessonSchema);
