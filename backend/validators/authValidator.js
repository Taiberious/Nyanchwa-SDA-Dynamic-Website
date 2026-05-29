import { body } from 'express-validator';

export const registerValidation = [
    body('name')
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ min: 3 })
        .withMessage('Name must be at least 3 characters'),

    body('email')
        .isEmail()
        .withMessage('Valid email is required')
        .normalizeEmail(),

    body('password')
        .isLength({ min: 6 })
        .withMessage(
            'Password must be at least 6 characters'
        )
        .matches(/[A-Z]/)
        .withMessage(
            'Password must contain at least one uppercase letter'
        )
        .matches(/[0-9]/)
        .withMessage(
            'Password must contain at least one number'
        )
];

export const loginValidation = [
    body('email')
        .isEmail()
        .withMessage('Valid email required'),

    body('password')
        .notEmpty()
        .withMessage('Password is required')
];