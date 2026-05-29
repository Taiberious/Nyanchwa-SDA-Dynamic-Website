import Ministry from '../models/Ministry.js';

export const getMinistries = async (req, res) => {
  try {
    const ministries = await Ministry.find();

    res.status(200).json(ministries);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getMinistryById = async (req, res) => {
  try {
    const ministry = await Ministry.findById(req.params.id);

    if (!ministry) {
      return res.status(404).json({
        message: 'Ministry not found'
      });
    }

    res.status(200).json(ministry);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const createMinistry = async (req, res) => {
  try {
    const ministry = await Ministry.create(req.body);

    res.status(201).json(ministry);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};