import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import cluster from "cluster";
import os from "os";
import mongoSanitize from "express-mongo-sanitize";
import { startBulletinScheduler } from "./utils/bulletinScheduler.js";

// routes
import authRoutes from "./routes/authRoutes.js";
import ministryRoutes from "./routes/ministryRoutes.js";
import sermonRoutes from "./routes/sermonRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import prayerRoutes from "./routes/prayerRoutes.js";
import donationRoutes from "./routes/donationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import lessonRoutes from "./routes/lessonRoutes.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import visitRoutes from "./routes/visitRoutes.js";

// caching middleware
import { cacheMiddleware } from "./utils/cache.js";

dotenv.config();

const app = express();

/* ---------------- MIDDLEWARE ---------------- */
app.use(express.json());

// Custom NoSQL Injection Sanitization Middleware
app.use((req, res, next) => {
  const sanitize = (obj) => {
    if (obj && typeof obj === "object") {
      for (const key in obj) {
        if (key.startsWith("$") || key.includes(".")) {
          delete obj[key];
        } else if (typeof obj[key] === "object") {
          sanitize(obj[key]);
        }
      }
    }
  };
  sanitize(req.body);
  sanitize(req.params);
  if (req.query) {
    try {
      for (const key in req.query) {
        if (key.startsWith("$") || key.includes(".")) {
          delete req.query[key];
        }
      }
    } catch (err) {
      // Ignored if req.query is completely immutable
    }
  }
  next();
});

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.use(helmet());
app.use(compression());
app.use(morgan("dev"));
app.use(cookieParser());

/* ---------------- RATE LIMIT ---------------- */
let rateLimitStore = undefined;

if (process.env.REDIS_URL) {
  try {
    const { default: RedisStore } = await import("rate-limit-redis");
    const { createClient } = await import("redis");
    const redisClient = createClient({ url: process.env.REDIS_URL });
    await redisClient.connect();
    rateLimitStore = new RedisStore({
      sendCommand: (...args) => redisClient.sendCommand(args),
    });
    console.log("✅ Redis rate limit store initialized");
  } catch (err) {
    console.warn("⚠️ Failed to initialize Redis rate limit store, using in-memory:", err.message);
  }
}

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    store: rateLimitStore,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

/* ---------------- STATIC FILES ---------------- */
app.use("/uploads", express.static("uploads"));

/* ---------------- ROUTES ---------------- */
app.use("/api/auth", authRoutes);
app.use("/api/ministries", cacheMiddleware(300), ministryRoutes);
app.use("/api/sermons", cacheMiddleware(300), sermonRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/events", cacheMiddleware(300), eventRoutes);
app.use("/api/prayers", prayerRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/lessons", cacheMiddleware(300), lessonRoutes);
app.use("/api/announcements", cacheMiddleware(120), announcementRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/gallery", cacheMiddleware(300), galleryRoutes);
app.use("/api/visits", visitRoutes);

/* ---------------- DB CONNECTION & RUN ---------------- */
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env");
  process.exit(1);
}

// Security Check: Verify JWT Secret is defined and strong
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET === "your_super_secret_key" || JWT_SECRET === "your_secret") {
  if (process.env.NODE_ENV === "production") {
    console.error("❌ ERROR: A strong, unique JWT_SECRET must be configured in production!");
    process.exit(1);
  } else {
    console.warn("⚠️ WARNING: Running with a default or weak JWT_SECRET. Ensure this is updated for production deployment!");
  }
}

const startServer = () => {
  mongoose
    .connect(MONGO_URI, {
      maxPoolSize: 100,
      minPoolSize: 10,
      socketTimeoutMS: 45000,
    })
    .then(() => {
      console.log(`✅ Worker ${process.pid} connected to MongoDB`);

      app.listen(PORT, () => {
        console.log(`🚀 Worker ${process.pid} running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error(`❌ Worker ${process.pid} MongoDB Connection Error:`, err.message);
    });
};

if (process.env.NODE_ENV === "production" && cluster.isPrimary) {
  const numCPUs = os.cpus().length;
  console.log(`Primary process ${process.pid} is running`);
  
  // Start the weekly bulletin scheduler on the primary process only
  startBulletinScheduler();

  console.log(`Forking server on ${numCPUs} CPUs...`);

  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.warn(`Worker ${worker.process.pid} died. Spawning a new worker...`);
    cluster.fork();
  });
} else {
  // Start the weekly bulletin scheduler once in local development
  if (process.env.NODE_ENV !== "production") {
    startBulletinScheduler();
  }
  startServer();
}