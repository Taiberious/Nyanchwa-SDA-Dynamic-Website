import mongoose from "mongoose";
import dotenv from "dotenv";
import Ministry from "../models/Ministry.js";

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

const seedMinistriesOnly = async () => {
  try {
    console.log("Connecting to database...");
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/churchDB");
    console.log("Connected! Checking active ministries...");

    for (const item of defaultMinistries) {
      const exists = await Ministry.findOne({ slug: item.slug });
      if (!exists) {
        await Ministry.create(item);
        console.log(`✅ Created ministry: ${item.name}`);
      } else {
        console.log(`ℹ️ Ministry already exists: ${item.name}`);
      }
    }

    console.log("🎉 Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding ministries:", error);
    process.exit(1);
  }
};

seedMinistriesOnly();
