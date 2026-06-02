import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import User from "../models/User.js";
import Sermon from "../models/Sermon.js";
import Event from "../models/Event.js";
import Prayer from "../models/Prayer.js";
import Ministry from "../models/Ministry.js";
import Lesson from "../models/Lesson.js";

dotenv.config();

const defaultMinistries = [
  {
    name: "Music Ministry",
    slug: "music-ministry",
    description: "Leading the congregation in worship through hymns, choirs, praise, and inspirational melodies. The Music Ministry is the heart of our praise worship services, bringing members together in song and spiritual elevation.",
    mission: "To inspire and lead the congregation in deep, meaningful worship of God through holy, scripture-based music.",
    meetingSchedule: "Saturdays 2:00 PM - 4:00 PM, Wednesdays 5:30 PM",
    contactEmail: "music@namhchurch.org",
    contactPhone: "+254 712 345678",
    activities: [
      "Weekly Choir Rehearsals",
      "Sabbath Praise & Worship Services",
      "Quarterly Musical Concerts & Choral Festivals",
      "Youth Chorister Training & Vocal Coaching"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    name: "Prayer Ministry",
    slug: "prayer-ministry",
    description: "Interceding for members, families, and our local community through dedicated prayer services. We believe prayer is the key in the hand of faith to unlock heaven's storehouse.",
    mission: "To build a praying church that seeks God's face constantly and stands in the gap for others.",
    meetingSchedule: "Daily Morning Prayers: 5:00 AM - 6:00 AM, Fridays 5:00 PM",
    contactEmail: "prayer@namhchurch.org",
    contactPhone: "+254 723 456789",
    activities: [
      "Daily Dawn Devotionals",
      "Wednesday Evening Intercessory Prayers",
      "Monthly Half-Day Prayer Vigils & Fasting",
      "Hospital Visitation and Healing Prayer Circles"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1544764200-d834fd210a23?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    name: "Children Ministry",
    slug: "children-ministry",
    description: "Teaching young minds biblical values through active Sabbath School and spiritual activities. Our teachers are committed to laying a strong spiritual foundation in the early years of life.",
    mission: "To nurture children into a loving, serving relationship with Jesus Christ.",
    meetingSchedule: "Saturdays 9:00 AM - 10:30 AM (Sabbath School)",
    contactEmail: "children@namhchurch.org",
    contactPhone: "+254 734 567890",
    activities: [
      "Sabbath School Classes (Beginner, Kindergarten, Primary)",
      "Vacation Bible School (VBS) Annual Camps",
      "Children's Story time & Puppet Shows",
      "Junior Choir and Scripture Recitation"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1472289065668-ce650ac443d2?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    name: "Youth Ministry",
    slug: "youth-ministry",
    description: "Empowering young people spiritually, socially, and mentally through vibrant fellowship, community services, and leadership training. We encourage young adults to be active disciples.",
    mission: "To lead youth into a saving relationship with Christ and equip them for service.",
    meetingSchedule: "Saturdays 2:35 PM - 4:30 PM (AY Youth Fellowship)",
    contactEmail: "youth@namhchurch.org",
    contactPhone: "+254 745 678901",
    activities: [
      "Adventist Youth (AY) Fellowship",
      "Youth Camps & Hiking Expeditions",
      "Community Cleaning & Outreach Projects",
      "Career Guidance, Talents Night & Bible Trivia"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    name: "Bible Study",
    slug: "bible-study",
    description: "Deepening understanding of prophecy and scripture through weekly lesson study. We study to show ourselves approved unto God, workmen that need not be ashamed.",
    mission: "To systematically study the Word of God, uncovering practical truths for daily living.",
    meetingSchedule: "Saturdays 9:00 AM - 10:00 AM (Lesson Discussion)",
    contactEmail: "biblestudy@namhchurch.org",
    contactPhone: "+254 756 789012",
    activities: [
      "Sabbath School Quarterly Lesson Discussion",
      "Mid-week Prophecy Seminars",
      "Home Bible Study Groups",
      "Bible Marking & Memorization Challenges"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1504052434569-70ad58565b90?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1438243447756-97db78fc814c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    name: "Hospital Outreach",
    slug: "hospital-outreach",
    description: "Serving patients, medical staff, and visitors at Nyanchwa Hospital through compassionate missionary care, prayers, and distribution of inspirational materials.",
    mission: "To follow Christ's ministry of healing, offering comfort and spiritual hope to the sick.",
    meetingSchedule: "Saturdays 2:00 PM (Ward Visitations)",
    contactEmail: "outreach@namhchurch.org",
    contactPhone: "+254 767 890123",
    activities: [
      "Weekly Hospital Ward Visits & Prayers",
      "Distribution of Steps to Christ & Devotionals",
      "Assisting needy patients with care packages",
      "Staff Devotion & Encouragement Services"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop"
    ]
  }
];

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
    await Ministry.deleteMany({});
    await Lesson.deleteMany({});

    console.log("Creating default administrator...");
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      name: "Nyanchwa Church Admin",
      email: "admin@nyanchwachurch.org",
      password: adminPassword,
      role: "admin",
      isVerified: true,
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
        youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      },
      {
        title: "The Ultimate Sacrifice of Love",
        preacher: "Elder Benson Nyberg",
        verse: "John 3:16-21",
        date: "2026-05-09",
        thumbnail: "https://images.unsplash.com/photo-1544764200-d834fd210a23?q=80&w=600&auto=format&fit=crop",
        youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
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

    console.log("Creating sample ministries...");
    const ministries = await Ministry.create(defaultMinistries);
    console.log(`✅ ${ministries.length} ministries created.`);

    console.log("Creating sample lessons...");
    const lessons = await Lesson.create([
      {
        _id: "mock-lesson-1",
        title: "The Three Angels' Messages",
        quarter: "Q2 2026",
        memoryVerse: "Fear God and give glory to Him, for the hour of His judgment has come.",
        memoryVerseReference: "Revelation 14:7",
        studyGuide: "In this week’s lesson guide, we explore the historic setting and modern significance of Revelation 14. We examine standard Adventist interpretations of the judgment hour, the call to worship the Creator, and the warning against deceptive global union forces.",
        discussionQuestions: [
          "What is the connection between creation and true worship?",
          "How does standard modern secularism challenge the message of the first angel?",
          "In what practical ways can we proclaim Christ's love while sharing warnings?"
        ],
        date: "2026-05-23",
      },
      {
        _id: "mock-lesson-2",
        title: "The Seal of God & Mark of the Beast",
        quarter: "Q2 2026",
        memoryVerse: "Here is the patience of the saints; here are those who keep the commandments of God.",
        memoryVerseReference: "Revelation 14:12",
        studyGuide: "This guide dives deeply into the seals, comparing the seal of ownership by God and the marked allegiances of beast powers. We look at the Sabbath as a core sign of allegiance and loyalty.",
        discussionQuestions: [
          "Why is character preparation vital to receiving the final seal of ownership?",
          "What does keeping the commandments of God mean in a grace-filled covenant?"
        ],
        date: "2026-05-30",
      }
    ]);
    console.log(`✅ ${lessons.length} lessons created.`);

    console.log("🎉 Database successfully loaded and populated!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
