import mongoose from 'mongoose';

const sermonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    preacher: {
      type: String,
      required: true
    },

    description: String,

    videoUrl: String,

    audioUrl: String,

    thumbnail: String,

    notesPdf: String,

    scripture: String,

    category: String,

    currentSermon: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Sermon', sermonSchema);