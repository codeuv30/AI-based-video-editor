import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
  originalName: {
    type: String,
    required: true,
    trim: true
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
  mimeType: String,
  fileSize: Number,

  // Video metadata
  duration: Number,
  sourceFps: Number,
  width: Number,
  height: Number,

  // Optional preview image
  thumbnail: String,
});

export default assetSchema;