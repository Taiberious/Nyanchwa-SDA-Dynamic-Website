import Sermon from '../models/Sermon.js';

export const getCurrentSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findOne({
      currentSermon: true
    });

    res.status(200).json(sermon);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getPreviousSermons = async (req, res) => {
  try {
    const sermons = await Sermon.find({
      currentSermon: false
    }).sort({ createdAt: -1 });

    res.status(200).json(sermons);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const createSermon = async (req, res) => {
  try {
    const sermon = await Sermon.create(req.body);

    res.status(201).json(sermon);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};