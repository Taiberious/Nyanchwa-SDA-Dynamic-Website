import express from 'express';

import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

/*
=================================
M-PESA STK PUSH
=================================
*/

router.post(
  '/stkpush',

  authMiddleware,

  async (req, res) => {
    try {
      const { amount, phone } =
        req.body;

      res.status(200).json({
        success: true,
        message:
          'M-Pesa payment initiated',

        amount,
        phone
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

/*
=================================
M-PESA CALLBACK
=================================
*/

router.post(
  '/callback',

  async (req, res) => {
    try {
      console.log(req.body);

      res.status(200).json({
        success: true
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

export default router;