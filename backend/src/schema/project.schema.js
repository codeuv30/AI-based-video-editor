import mongoose from "mongoose";
import trackSchema from "./tracks.schema.js";
import assetSchema from "./assets.schema.js";

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Project Name is required!"],
  },
  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: [true, "User Id is required"],
  },
  resolution: {
    width: {
      type: Number,
      required: [true, "Width is required"],
      default: 1920,
      min: 2,
      max: 3840,
      validate: {
        validator: (v) => Number.isInteger(v) && v % 2 === 0,
        message: "Width must be an even whole number",
      },
    },
    height: {
      type: Number,
      required: [true, "Height is required"],
      default: 1080,
      min: 2,
      max: 3840,
      validate: {
        validator: (v) => Number.isInteger(v) && v % 2 === 0,
        message: "Height must be an even whole number",
      },
    },
  },
  fps: { type: Number, enum: [24, 30, 60], default: 30 },
  aspectRatio: {
    type: String,
    required: [true, "Aspect Ratio is required!"],
    enum: ["16:9", "9:16", "1:1", "4:5"],
    default: "16:9",
  },
  outputResolution: {
    width: {
      type: Number,
      required: [true, "Width is required"],
      default: 1920,
      min: 2,
      max: 3840,
      validate: {
        validator: (v) => Number.isInteger(v) && v % 2 === 0,
        message: "Width must be an even whole number",
      },
    },
    height: {
      type: Number,
      required: [true, "Height is required"],
      default: 1080,
      min: 2,
      max: 3840,
      validate: {
        validator: (v) => Number.isInteger(v) && v % 2 === 0,
        message: "Height must be an even whole number",
      },
    },
  },
  thumbnail: {
    type: String,
  },
  assets: {
    type: [assetSchema],
    default: [],
  },
  tracks: {
    type: [trackSchema],
    default: [],
  },
  duration: {
    type: Number,
    required: [true, "Duration is required!"]
  }
}, { timestamps: true });

const projectModel = mongoose.model("Projects", projectSchema);

export default projectModel;
