import express from 'express';

import {
    submitContactForm
} from '../controllers/contactController.js';

import {
    contactValidation
} from '../validators/contactValidator.js';

import validationMiddleware from '../middleware/validationMiddleware.js';

const router = express.Router();

/*
=================================
CONTACT FORM
=================================
*/

router.post(
    '/',

    contactValidation,

    validationMiddleware,

    submitContactForm
);

export default router;