import mongoose from "mongoose";
import { env } from "../config/env.js";

export async function connectToDatabase() {
  if (!env.mongoUri) {
    console.warn("MONGODB_URI is not set; database-backed routes will be unavailable.");
    return;
  }

  await mongoose.connect(env.mongoUri);
  console.info("Connected to MongoDB.");
}
