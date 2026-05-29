const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb+srv://celestinenyoka:Nathan254@cluster0.zioj3qs.mongodb.net/?appName=Cluster0";
  console.log(`Connecting to MongoDB at: ${uri}`);
  
  const connect = async () => {
    try {
      await mongoose.connect(uri);
      console.log("✅ MongoDB Connected Successfully");
    } catch (error) {
      console.error("❌ MongoDB connection failed:", error.message);
      console.log("🔄 Retrying in 5 seconds...");
      setTimeout(connect, 5000);
    }
  };

  await connect();
};

module.exports = connectDB;
