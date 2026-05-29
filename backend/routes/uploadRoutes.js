import express from 'express';

import upload from '../middleware/uploadMiddleware.js';

import { authMiddleware } from '../middleware/authMiddleware.js';

import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

/*
=================================
UPLOAD SERMON
=================================
*/

router.post(
  '/sermon',

  authMiddleware,

  roleMiddleware(
    'admin',
    'pastor',
    'media'
  ),

  upload.single('file'),

  async (req, res) => {
    try {
      res.status(200).json({
        success: true,
        message:
          'File uploaded successfully',

        file: req.file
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
UPLOAD MULTIPLE FILES
=================================
*/

router.post(
  '/gallery',

  authMiddleware,

  roleMiddleware(
    'admin',
    'media'
  ),

  upload.array('files', 10),

  async (req, res) => {
    try {
      res.status(200).json({
        success: true,

        files: req.files
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

export default router;