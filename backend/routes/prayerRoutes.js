import express from "express";
import {
  submitPrayer,
  getPrayers,
  getPublicPrayers,
  prayForRequest,
  deletePrayer
} from "../controllers/prayerController.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public: Submit prayer request
router.post("/", submitPrayer);

// Public: View public prayer wall requests
router.get("/wall", getPublicPrayers);

// Public: Support/increment prayer request count
router.post("/:id/pray", prayForRequest);

// Admin/Pastor: View all prayer requests (inbox style)
router.get(
  "/",
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "admin"),
  getPrayers
);

// Admin/Pastor: Delete prayer request
router.delete(
  "/:id",
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "admin"),
  deletePrayer
);

export default router;