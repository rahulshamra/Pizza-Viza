import mongoose from "mongoose";

const MONGO_URI = process.env.DB_URL;

export async function connectDB() {
  if (mongoose.connection.readyState === 0) {
    if (!MONGO_URI) {
      throw new Error("DB_URL is not set. Add it to your .env file.");
    }
    await mongoose.connect(MONGO_URI);

  }
}