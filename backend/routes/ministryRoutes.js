import express from 'express';

import {
  getMinistries,
  getMinistryById,
  createMinistry
} from '../controllers/ministryController.js';

import { authMiddleware } from '../middleware/authMiddleware.js';

import roleMiddleware from '../middleware/roleMiddleware.js';

import {
  ministryValidation
} from '../validators/ministryValidator.js';

import validationMiddleware from '../middleware/validationMiddleware.js';

const router = express.Router();

/*
=================================
GET ALL MINISTRIES
=================================
*/

router.get(
  '/',
  getMinistries
);

/*
=================================
GET SINGLE MINISTRY
=================================
*/

router.get(
  '/:id',
  getMinistryById
);

/*
=================================
CREATE MINISTRY
=================================
*/

router.post(
  '/',

  authMiddleware,

  roleMiddleware(
    'admin',
    'pastor'
  ),

  ministryValidation,

  validationMiddleware,

  createMinistry
);

export default router;