import { body } from 'express-validator';

export const sermonValidation = [
    body('title')
        .notEmpty()
        .withMessage('Sermon title is required'),

    body('preacher')
        .notEmpty()
        .withMessage('Preacher name is required'),

    body('description')
        .optional(),

    body('scripture')
        .optional(),

    body('verse')
        .optional(),

    body('videoUrl')
        .optional()
        .custom((val) => {
            if (val && val.trim() !== "" && !val.startsWith("http")) {
                throw new Error("Invalid video URL format");
            }
            return true;
        }),

    body('audioUrl')
        .optional()
        .custom((val) => {
            if (val && val.trim() !== "" && !val.startsWith("http")) {
                throw new Error("Invalid audio URL format");
            }
            return true;
        })
];