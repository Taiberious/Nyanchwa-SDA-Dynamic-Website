import Prayer from "../models/Prayer.js";

// Submit prayer request
export const submitPrayer = async (req, res) => {
  try {
    const { name, email, message, isPublic } = req.body;
    const prayer = await Prayer.create({
      name: name || "Anonymous",
      email,
      message,
      isPublic: !!isPublic,
    });
    res.status(201).json({
      message: "Prayer submitted",
      prayer,
    });
  } catch (error) {
    res.status(500).json({ message: "Error submitting prayer" });
  }
};

// Admin: Get all prayers
export const getPrayers = async (req, res) => {
  try {
    const prayers = await Prayer.find().sort({ createdAt: -1 });
    res.json(prayers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prayers" });
  }
};

// Public: Get public prayer wall list
export const getPublicPrayers = async (req, res) => {
  try {
    const prayers = await Prayer.find({ isPublic: true }).sort({ createdAt: -1 });
    res.json(prayers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching public prayers" });
  }
};

// Public: Support prayer count increment
export const prayForRequest = async (req, res) => {
  try {
    const prayer = await Prayer.findByIdAndUpdate(
      req.params.id,
      { $inc: { prayedCount: 1 } },
      { new: true }
    );
    if (!prayer) return res.status(404).json({ message: "Prayer request not found" });
    res.json({ success: true, prayedCount: prayer.prayedCount });
  } catch (error) {
    res.status(500).json({ message: "Error updating prayer count" });
  }
};

// Admin: Delete prayer request
export const deletePrayer = async (req, res) => {
  try {
    await Prayer.findByIdAndDelete(req.params.id);
    res.json({ message: "Prayer deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting prayer" });
  }
};
