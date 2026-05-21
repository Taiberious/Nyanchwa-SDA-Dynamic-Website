const mongoose = require("mongoose");

const sermonSchema = new mongoose.Schema(
  {
    title: String,
    preacher: String,
    verse: String,
    date: String,
    thumbnail: String,
    video: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Sermon", sermonSchema);
