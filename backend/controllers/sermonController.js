import Sermon from "../models/Sermon.js";

/*
GET ALL SERMONS
*/
export const getPreviousSermons = async (req, res) => {
  try {
    const sermons = await Sermon.find().sort({ createdAt: -1 });
    res.json(sermons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
GET CURRENT SERMON (latest one)
*/
export const getCurrentSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findOne().sort({ createdAt: -1 });
    res.json(sermon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
GET SINGLE SERMON
*/
export const getSermonById = async (req, res) => {
  try {
    const sermon = await Sermon.findById(req.params.id);

    if (!sermon) {
      return res.status(404).json({ message: "Sermon not found" });
    }

    res.json(sermon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
CREATE SERMON
*/
export const createSermon = async (req, res) => {
  try {
    const {
      title,
      preacher,
      date,
      verse,
      scripture,
      thumbnail,
      image,
      videoUrl,
      youtubeLink,
      description
    } = req.body;

    const sermonData = {
      title,
      preacher,
      date: date || new Date().toISOString().split('T')[0],
      verse: verse || scripture || "Redemption Study",
      thumbnail: thumbnail || image || "https://images.unsplash.com/photo-1519491050282-cf00c82424b4",
      videoUrl: videoUrl || youtubeLink || "",
      description: description || ""
    };

    const sermon = await Sermon.create(sermonData);
    res.status(201).json({ success: true, sermon });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/*
SYNC SERMONS FROM YOUTUBE RSS FEED
*/
import axios from "axios";

export const syncYoutubeSermons = async (req, res) => {
  try {
    // Default to a known SDA youtube channel ID (e.g. Hope Channel or similar) if not provided
    const channelId = req.body.channelId || process.env.YOUTUBE_CHANNEL_ID || "UCf3dD2EkyZgD5Q3Qk4-g_oA";
    console.log(`Syncing YouTube sermons for channel: ${channelId}`);

    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    const response = await axios.get(feedUrl, { timeout: 10000 });
    const xmlData = response.data;

    // Regex to extract <entry> blocks
    const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
    let match;
    const entries = [];
    while ((match = entryRegex.exec(xmlData)) !== null) {
      entries.push(match[1]);
    }

    let newSermonsCount = 0;
    const syncedSermons = [];

    for (const entry of entries) {
      const videoIdMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
      const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
      const descMatch = entry.match(/<media:description>([\s\S]*?)<\/media:description>/);
      const pubMatch = entry.match(/<published>([^<]+)<\/published>/);
      const thumbMatch = entry.match(/<media:thumbnail[^>]+url="([^"]+)"/);

      if (!videoIdMatch || !titleMatch) continue;

      const videoId = videoIdMatch[1].trim();
      const title = titleMatch[1].trim();
      const description = descMatch ? descMatch[1].trim() : "";
      const publishedDate = pubMatch ? pubMatch[1].trim().split("T")[0] : new Date().toISOString().split("T")[0];
      const thumbnail = thumbMatch ? thumbMatch[1].trim() : `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

      // Check if video is already present
      const existing = await Sermon.findOne({
        $or: [
          { videoUrl: { $regex: videoId, $options: "i" } },
          { title: title }
        ]
      });

      if (!existing) {
        const newSermon = await Sermon.create({
          title,
          preacher: "SDA Media Sync",
          date: publishedDate,
          verse: "YouTube Livestream",
          thumbnail,
          videoUrl,
          description: description.substring(0, 800) || "No sermon description transcript available."
        });
        newSermonsCount++;
        syncedSermons.push(newSermon);
      }
    }

    res.json({
      success: true,
      message: `Sync completed successfully. Added ${newSermonsCount} new sermons.`,
      count: newSermonsCount,
      sermons: syncedSermons
    });
  } catch (error) {
    console.error("YouTube Sync Error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

/*
DELETE SERMON
*/
export const deleteSermon = async (req, res) => {
  try {
    await Sermon.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Sermon deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
UPDATE SERMON
*/
export const updateSermon = async (req, res) => {
  try {
    const updated = await Sermon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, message: "Sermon updated successfully", sermon: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};