const Prayer = require("../models/Prayer");

exports.submitPrayer = async (req, res) => {
  try {
    const prayer = await Prayer.create(req.body);
    res.status(201).json({
      message: "Prayer submitted",
      prayer,
    });
  } catch (error) {
    res.status(500).json({ message: "Error submitting prayer" });
  }
};

exports.getPrayers = async (req, res) => {
  try {
    const prayers = await Prayer.find().sort({ createdAt: -1 });
    res.json(prayers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prayers" });
  }
};

exports.deletePrayer = async (req, res) => {
  try {
    await Prayer.findByIdAndDelete(req.params.id);
    res.json({ message: "Prayer deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting prayer" });
  }
};
