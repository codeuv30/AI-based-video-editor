import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
  originalName: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ["video", "audio", "image"],
    required: true,
  },
  fileUrl: {
    type: String,
    required: true,
  },
  publicId: {
    type: String,
    required: true,
  },
  mimeType: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number,
    min: 0,
  },
  duration: {
    type: Number,
    min: 0,
  },
  sourceFps: {
    type: Number,
    min: 0,
  },
  width: {
    type: Number,
    min: 1,
  },
  height: {
    type: Number,
    min: 1,
  },

  // Optional preview image
  thumbnail: String,
});

export default assetSchema;
