import { body } from 'express-validator';

export const ministryValidation = [
    body('name')
        .notEmpty()
        .withMessage('Ministry name is required')
        .isLength({ min: 3 })
        .withMessage(
            'Ministry name must be at least 3 characters'
        ),

    body('description')
        .notEmpty()
        .withMessage('Description is required')
        .isLength({ min: 20 })
        .withMessage(
            'Description must be at least 20 characters'
        ),

    body('leader')
        .notEmpty()
        .withMessage('Leader name is required'),

    body('email')
        .optional()
        .isEmail()
        .withMessage('Invalid email address'),

    body('phone')
        .optional()
        .isMobilePhone()
        .withMessage('Invalid phone number')
];