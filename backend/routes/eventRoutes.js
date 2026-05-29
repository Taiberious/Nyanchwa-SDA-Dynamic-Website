import express from 'express';

const router = express.Router();

/*
=================================
GET EVENTS
=================================
*/

router.get(
  '/',
  async (req, res) => {
    res.status(200).json({
      success: true,
      events: []
    });
  }
);

/*
=================================
CREATE EVENT
=================================
*/

router.post(
  '/',

  async (req, res) => {
    res.status(201).json({
      success: true,
      message:
        'Event created successfully'
    });
  }
);

export default router;