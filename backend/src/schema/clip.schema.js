import mongoose from "mongoose";

const clipSchema = new mongoose.Schema({
  assetId: {
    type: mongoose.Schema.Types.ObjectId,
  },

  timelineStart: {
    type: Number,
    required: true,
    min: 0,
  },

  sourceStart: {
    type: Number,
    default: 0,
    min: 0,
  },

  sourceEnd: {
    type: Number,
    min: 0,
  },

  playbackRate: {
    type: Number,
    default: 1,
    min: 0.1,
    max: 16,
  },
});

export default clipSchema