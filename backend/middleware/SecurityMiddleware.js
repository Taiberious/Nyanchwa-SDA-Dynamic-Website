import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';

export const helmetMiddleware =
    helmet();

export const mongoSanitizeMiddleware =
    mongoSanitize();

export const xssMiddleware = xss();

export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    max: 100,

    message: {
        success: false,
        message:
            'Too many requests, please try again later'
    }
});