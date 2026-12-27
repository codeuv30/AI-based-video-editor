import mongoose from "mongoose";
import clipSchema from "./clip.schema.js";

const trackSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  type: {
    type: String,
    enum: ["video", "audio", "text", "graphics"],
    required: true,
  },

  order: {
    type: Number,
    required: true,
  },

  clips: {
    type: [clipSchema],
    default: [],
  },
});

export default trackSchema;