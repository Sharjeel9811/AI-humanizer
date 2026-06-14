import mongoose from 'mongoose';

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export default async function connectDb() {
  if (cached.conn) {
    if (cached.conn.readyState === 1) return cached.conn;
    if (cached.conn.readyState === 2) return cached.conn;
  }

  const mongoUrl = process.env.MONGODB_URL || process.env.MONGO_URI;
  if (!mongoUrl) {
    console.log("No MongoDB URL configured, running without database");
    return null;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongoUrl, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
    console.log("Database Connected");
  } catch (error) {
    cached.promise = null;
    console.error("Database connection failed:", error.message);
    return null;
  }

  return cached.conn;
}
