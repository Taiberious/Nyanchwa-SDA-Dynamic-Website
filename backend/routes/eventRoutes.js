import express from 'express';
import {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent
} from '../controllers/eventController.js';
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', getEvent);

router.post(
  '/',
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "admin"),
  createEvent
);

router.put(
  '/:id',
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "admin"),
  updateEvent
);

router.delete(
  '/:id',
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "admin"),
  deleteEvent
);

export default router;