import express from 'express';

import {
  getCurrentSermon,
  getPreviousSermons,
  createSermon
} from '../controllers/sermonController.js';

import { authMiddleware } from '../middleware/authMiddleware.js';

import roleMiddleware from '../middleware/roleMiddleware.js';

import {
  sermonValidation
} from '../validators/sermonValidator.js';

import validationMiddleware from '../middleware/validationMiddleware.js';

const router = express.Router();

/*
=================================
CURRENT SERMON
=================================
*/

router.get(
  '/current',
  getCurrentSermon
);

/*
=================================
PREVIOUS SERMONS
=================================
*/

router.get(
  '/previous',
  getPreviousSermons
);

/*
=================================
CREATE SERMON
=================================
*/

router.post(
  '/',

  authMiddleware,

  roleMiddleware(
    'admin',
    'pastor',
    'media'
  ),

  sermonValidation,

  validationMiddleware,

  createSermon
);

export default router;