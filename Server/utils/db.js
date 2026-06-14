import mongoose from 'mongoose';

export default async function connectDb() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    if (conn) {
      console.log("Database Connected to the Server");
    }
  } catch (error) {
    console.error("Database connection failed:", error.message);
    console.log("Server will continue without database");
  }
}
