import express from 'express';

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import {
  registerValidation,
  loginValidation
} from '../validators/authValidator.js';

import validationMiddleware from '../middleware/validationMiddleware.js';

const router = express.Router();

/*
=================================
REGISTER
=================================
*/

router.post(
  '/register',

  registerValidation,

  validationMiddleware,

  async (req, res) => {
    try {
      const {
        name,
        email,
        password
      } = req.body;

      const hashedPassword =
        await bcrypt.hash(password, 12);

      const token = jwt.sign(
        {
          email,
          role: 'member'
        },
        process.env.JWT_SECRET,
        {
          expiresIn: '7d'
        }
      );

      res.status(201).json({
        success: true,
        token,

        user: {
          name,
          email,
          role: 'member'
        }
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

/*
=================================
LOGIN
=================================
*/

router.post(
  '/login',

  loginValidation,

  validationMiddleware,

  async (req, res) => {
    try {
      const { email, password } =
        req.body;

      if (
        email !== 'admin@church.com' ||
        password !== '123456'
      ) {
        return res.status(401).json({
          success: false,
          message:
            'Invalid email or password'
        });
      }

      const token = jwt.sign(
        {
          email,
          role: 'admin'
        },
        process.env.JWT_SECRET,
        {
          expiresIn: '7d'
        }
      );

      res.status(200).json({
        success: true,
        token
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

export default router;