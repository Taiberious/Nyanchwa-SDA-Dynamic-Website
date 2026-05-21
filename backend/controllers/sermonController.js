const Sermon = require("../models/Sermon");

exports.createSermon = async (req, res) => {
  try {
    const sermon = await Sermon.create(req.body);
    res.status(201).json(sermon);
  } catch (error) {
    res.status(500).json({ message: "Error creating sermon" });
  }
};

exports.getSermons = async (req, res) => {
  try {
    const sermons = await Sermon.find().sort({ createdAt: -1 });
    res.json(sermons);
  } catch (error) {
    res.status(500).json({ message: "Error fetching sermons" });
  }
};

exports.getSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findById(req.params.id);
    if (!sermon) return res.status(404).json({ message: "Sermon not found" });
    res.json(sermon);
  } catch (error) {
    res.status(500).json({ message: "Error fetching sermon" });
  }
};

exports.updateSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(sermon);
  } catch (error) {
    res.status(500).json({ message: "Error updating sermon" });
  }
};

exports.deleteSermon = async (req, res) => {
  try {
    await Sermon.findByIdAndDelete(req.params.id);
    res.json({ message: "Sermon deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting sermon" });
  }
};
