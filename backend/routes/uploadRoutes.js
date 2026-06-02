import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
=================================
UPLOAD SERMON
=================================
*/
router.post(
  '/sermon',
  protect,
  roleMiddleware(
    'Super Admin',
    'Pastor',
    'Media Team',
    'admin',
    'pastor',
    'media'
  ),
  upload.single('file'),
  async (req, res) => {
    try {
      res.status(200).json({
        success: true,
        message: 'File uploaded successfully',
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
UPLOAD LESSON BOOKLET (PDF/Word)
=================================
*/
router.post(
  '/lesson',
  protect,
  roleMiddleware(
    'Super Admin',
    'Pastor',
    'admin',
    'pastor',
    'lesson_teacher',
    'Elder',
    'elder'
  ),
  upload.single('file'),
  async (req, res) => {
    try {
      res.status(200).json({
        success: true,
        message: 'Lesson document uploaded successfully',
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
  protect,
  roleMiddleware(
    'Super Admin',
    'Media Team',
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