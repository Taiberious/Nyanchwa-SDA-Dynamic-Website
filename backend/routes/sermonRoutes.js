import express from "express";
import {
  getCurrentSermon,
  getPreviousSermons,
  getSermonById,
  createSermon,
  deleteSermon,
  updateSermon,
  syncYoutubeSermons,
} from "../controllers/sermonController.js";

import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  sermonValidation,
} from "../validators/sermonValidator.js";
import validationMiddleware from "../middleware/validationMiddleware.js";

const router = express.Router();

/*
=================================
SERMONS BASE ROUTE
=================================
*/
router.get("/", getPreviousSermons);

/*
=================================
CURRENT SERMON
=================================
*/
router.get("/current", getCurrentSermon);

/*
=================================
PREVIOUS SERMONS
=================================
*/
router.get("/previous", getPreviousSermons);

/*
=================================
LIVE STREAM STATUS
=================================
*/
router.get("/live-status", async (req, res) => {
  try {
    const now = new Date();
    // Sabbath is Saturday (getDay() === 6). Check hours between 9:00 AM and 1:00 PM
    const isSabbathMorning = now.getDay() === 6 && now.getHours() >= 9 && now.getHours() <= 13;
    const simulateLive = req.query.simulateLive === "true";
    const isLive = isSabbathMorning || simulateLive;

    res.json({
      isLive,
      videoId: isLive ? "dQw4w9WgXcQ" : null,
      title: "Nyanchwa SDA Church Sabbath Worship Service Live",
      platform: "YouTube"
    });
  } catch (error) {
    res.status(500).json({ isLive: false, message: error.message });
  }
});

/*
=================================
SINGLE SERMON
=================================
*/
router.get("/:id", getSermonById);

/*
=================================
CREATE SERMON
=================================
*/
router.post(
  "/",
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "Media Team", "admin", "media_team", "elder"),
  sermonValidation,
  validationMiddleware,
  createSermon
);

/*
=================================
SYNC SERMONS FROM YOUTUBE
=================================
*/
router.post(
  "/sync-youtube",
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "Media Team", "admin", "media_team", "elder"),
  syncYoutubeSermons
);

/*
=================================
DELETE SERMON
=================================
*/
router.delete(
  "/:id",
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "Media Team", "admin", "media_team", "elder"),
  deleteSermon
);

/*
=================================
UPDATE SERMON
=================================
*/
router.put(
  "/:id",
  protect,
  roleMiddleware("Super Admin", "Pastor", "Elder", "Media Team", "admin", "media_team", "elder"),
  updateSermon
);

export default router;