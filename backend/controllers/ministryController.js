import Ministry from "../models/Ministry.js";

// GET ALL
export const getMinistries = async (req, res) => {
  try {
    const ministries = await Ministry.find();

    res.json(ministries);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// GET SINGLE
export const getMinistryBySlug = async (req, res) => {
  try {
    const ministry = await Ministry.findOne({
      slug: req.params.slug,
    });

    if (!ministry) {
      return res.status(404).json({
        message: "Ministry not found",
      });
    }

    res.json(ministry);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// CREATE
export const createMinistry = async (req, res) => {
  try {
    const ministry = await Ministry.create(req.body);

    res.status(201).json(ministry);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// DELETE
export const deleteMinistry = async (req, res) => {
  try {
    const ministry = await Ministry.findByIdAndDelete(req.params.id);

    if (!ministry) {
      return res.status(404).json({
        message: "Ministry not found",
      });
    }

    res.json({ success: true, message: "Ministry deleted successfully" });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};