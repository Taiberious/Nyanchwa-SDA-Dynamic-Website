import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, required: true },
    phone: String,
    password: String,
    role: {
      type: String,
      enum: [
        "member",
        "admin",
        "super_admin",
        "pastor",
        "elder",
        "chorister",
        "lesson_teacher",
        "ministry_leader",
        "treasurer",
        "event_coordinator",
        "media_team"
      ],
      default: "member"
    },

    isVerified: { type: Boolean, default: false },
    verificationCode: String,
    verificationExpires: Date,
  },
  { timestamps: true }
);

userSchema.index({ createdAt: -1 });

export default mongoose.model("User", userSchema);