import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/churchDB";
  const maskedUri = uri.replace(/:([^:@]+)@/, ":******@");
  console.log(`Connecting to MongoDB at: ${maskedUri}`);

  const connect = async () => {
    try {
      await mongoose.connect(uri, {
        maxPoolSize: 100,
        minPoolSize: 10,
        socketTimeoutMS: 45000,
      });
      console.log("✅ MongoDB Connected Successfully");
    } catch (error) {
      console.error("❌ MongoDB connection failed:", error.message);
      console.log("🔄 Retrying in 5 seconds...");
      setTimeout(connect, 5000);
    }
  };

  await connect();
};

export default connectDB;
