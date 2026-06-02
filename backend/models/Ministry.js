import mongoose from "mongoose";

const ministrySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    description: {
      type: String,
      required: true,
    },

    mission: {
      type: String,
      default: "",
    },

    leaders: [
      {
        type: String,
      },
    ],

    activities: [
      {
        type: String,
      },
    ],

    gallery: [
      {
        type: String,
      },
    ],

    meetingSchedule: {
      type: String,
      default: "",
    },

    contactEmail: {
      type: String,
      default: "",
    },

    contactPhone: {
      type: String,
      default: "",
    },

    upcomingEvents: [
      {
        title: String,
        date: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Ministry = mongoose.model("Ministry", ministrySchema);

export default Ministry;