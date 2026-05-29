import { body } from 'express-validator';

export const sermonValidation = [
    body('title')
        .notEmpty()
        .withMessage('Sermon title is required'),

    body('preacher')
        .notEmpty()
        .withMessage('Preacher name is required'),

    body('description')
        .notEmpty()
        .withMessage('Description is required'),

    body('scripture')
        .notEmpty()
        .withMessage('Scripture reference is required'),

    body('videoUrl')
        .optional()
        .isURL()
        .withMessage('Invalid video URL'),

    body('audioUrl')
        .optional()
        .isURL()
        .withMessage('Invalid audio URL')
];