import mongoose from "mongoose";
import CONFIG from "./config.js";

export const connectToDB = async () => {
  try {
    await mongoose.connect(CONFIG.MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
