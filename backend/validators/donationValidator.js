import { body } from 'express-validator';

export const donationValidation = [
    body('amount')
        .isNumeric()
        .withMessage('Amount must be a number')
        .custom((value) => value > 0)
        .withMessage('Amount must be greater than zero'),

    body('phone')
        .notEmpty()
        .withMessage('Phone number is required')
];