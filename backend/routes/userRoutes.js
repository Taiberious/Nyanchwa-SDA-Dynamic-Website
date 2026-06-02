import express from 'express';
import bcrypt from 'bcryptjs';
import { protect } from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';
import User from '../models/User.js';

const router = express.Router();

// Change password
router.put(
    '/change-password',
    protect,
    async (req, res) => {
        try {
            const { currentPassword, newPassword } = req.body;
            const user = await User.findById(req.user.id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }

            const match = await bcrypt.compare(currentPassword, user.password);
            if (!match) {
                return res.status(400).json({ success: false, message: 'Incorrect current password' });
            }

            user.password = await bcrypt.hash(newPassword, 12);
            await user.save();

            res.status(200).json({ success: true, message: 'Password updated successfully' });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
);

// Get all users (Admin only)
router.get(
    '/',
    protect,
    roleMiddleware('Super Admin', 'Pastor', 'admin', 'elder', 'Elder'),
    async (req, res) => {
        try {
            const users = await User.find().select('-password').sort({ createdAt: -1 });
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
);

// Update user role (Admin only)
router.put(
    '/:id/role',
    protect,
    roleMiddleware('Super Admin', 'Pastor', 'admin', 'elder', 'Elder'),
    async (req, res) => {
        try {
            const { role } = req.body;
            const user = await User.findByIdAndUpdate(
                req.params.id,
                { role },
                { new: true }
            ).select('-password');
            
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }

            res.status(200).json({ success: true, user });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
);

// Delete user (Admin only)
router.delete(
    '/:id',
    protect,
    roleMiddleware('Super Admin', 'Pastor', 'admin'),
    async (req, res) => {
        try {
            const user = await User.findByIdAndDelete(req.params.id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            res.status(200).json({ success: true, message: 'User deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
);

export default router;