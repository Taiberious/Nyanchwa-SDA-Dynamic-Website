import mongoose from 'mongoose';

const ministrySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    mission: String,

    vision: String,

    leader: String,

    email: String,

    phone: String,

    meetingDay: String,

    meetingTime: String,

    image: String,

    gallery: [String],

    activities: [String]
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Ministry', ministrySchema);