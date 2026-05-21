require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const sermonRoutes = require("./routes/sermonRoutes");
const eventRoutes = require("./routes/eventRoutes");
const prayerRoutes = require("./routes/prayerRoutes");
const donationRoutes = require("./routes/donationRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const announcementRoutes = require("./routes/announcementRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/sermons", sermonRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/prayers", prayerRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/announcements", announcementRoutes);

app.get("/", (req, res) => {
  res.send("NAMH Church Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
