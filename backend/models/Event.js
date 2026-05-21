const mongoose = require("mongoose");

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

module.exports = mongoose.model("Event", eventSchema);
