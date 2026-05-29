import express from 'express';

import { authMiddleware } from '../middleware/authMiddleware.js';

import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

/*
=================================
GET ALL USERS
=================================
*/

router.get(
    '/',

    authMiddleware,

    roleMiddleware('admin'),

    async (req, res) => {
        res.status(200).json({
            success: true,
            users: []
        });
    }
);

export default router;