import { body } from 'express-validator';

export const contactValidation = [
    body('name')
        .notEmpty()
        .withMessage('Name is required'),

    body('email')
        .isEmail()
        .withMessage('Valid email required'),

    body('message')
        .notEmpty()
        .withMessage('Message is required')
        .isLength({ min: 10 })
        .withMessage(
            'Message must be at least 10 characters'
        )
];