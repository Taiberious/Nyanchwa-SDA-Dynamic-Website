import express from 'express';
import {
    submitContactForm,
    getContactMessages
} from '../controllers/contactController.js';
import {
    contactValidation
} from '../validators/contactValidator.js';
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validationMiddleware from '../middleware/validationMiddleware.js';

const router = express.Router();

router.post(
    '/',
    contactValidation,
    validationMiddleware,
    submitContactForm
);

router.get(
    '/',
    protect,
    roleMiddleware("Super Admin", "Pastor", "admin"),
    getContactMessages
);

export default router;