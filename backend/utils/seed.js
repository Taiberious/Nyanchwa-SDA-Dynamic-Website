const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("../models/User");
const Sermon = require("../models/Sermon");
const Event = require("../models/Event");
const Prayer = require("../models/Prayer");

dotenv.config();

const seedData = async () => {
  try {
    console.log("Connecting to database to seed...");
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/churchDB");
    console.log("Connected! Clearing existing data...");

    // Clear existing data
    await User.deleteMany({});
    await Sermon.deleteMany({});
    await Event.deleteMany({});
    await Prayer.deleteMany({});

    console.log("Creating default administrator...");
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      name: "Nyanchwa Church Admin",
      email: "admin@nyanchwachurch.org",
      password: adminPassword,
      role: "admin",
    });
    console.log(`✅ Admin User Created: ${admin.email}`);

    console.log("Creating sample sermons...");
    const sermons = await Sermon.create([
      {
        title: "Walking in Faith and Victory",
        preacher: "Pastor John Omwega",
        verse: "Hebrews 11:1-6",
        date: "2026-05-16",
        thumbnail: "https://images.unsplash.com/photo-1438243447756-97db78fc814c?q=80&w=600&auto=format&fit=crop",
        video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      },
      {
        title: "The Ultimate Sacrifice of Love",
        preacher: "Elder Benson Nyberg",
        verse: "John 3:16-21",
        date: "2026-05-09",
        thumbnail: "https://images.unsplash.com/photo-1544764200-d834fd210a23?q=80&w=600&auto=format&fit=crop",
        video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      },
    ]);
    console.log(`✅ ${sermons.length} sermons created.`);

    console.log("Creating sample events...");
    const events = await Event.create([
      {
        title: "Annual Sabbath Camp Meeting",
        date: "2026-06-15",
        time: "08:00 AM",
        location: "Nyanchwa SDA Main Sanctuary",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop",
      },
      {
        title: "Community Health Outreach Expo",
        date: "2026-05-24",
        time: "09:00 AM",
        location: "Nyanchwa Mission Hospital Plaza",
        image: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?q=80&w=600&auto=format&fit=crop",
      },
    ]);
    console.log(`✅ ${events.length} events created.`);

    console.log("Creating sample prayer requests...");
    const prayers = await Prayer.create([
      {
        name: "Dorcas Kemunto",
        email: "dorcas@example.com",
        message: "Please pray for the quick recovery of my mother who is undergoing surgery at Nyanchwa Hospital.",
      },
      {
        name: "Samuel Onsongo",
        email: "samuel@example.com",
        message: "Requesting prayers for my family and spiritual strength as we go through this transition period.",
      },
    ]);
    console.log(`✅ ${prayers.length} prayer requests created.`);

    console.log("🎉 Database successfully loaded and populated!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
