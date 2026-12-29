import mongoose from "mongoose";

const clipSchema = new mongoose.Schema({
  assetId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  kind: {
    type: String,
    enum: ["media", "text"],
    required: true,
  },
  content: {
    type: String,
    trim: true,
  },
  duration: {
    type: Number,
    min: 0,
  },
  transform: {
    x: Number,
    y: Number,
    width: {
      type: Number,
      min: 1,
    },
    height: {
      type: Number,
      min: 1,
    },
    rotation: {
      type: Number,
      default: 0,
    },
    opacity: {
      type: Number,
      min: 0,
      max: 1,
      default: 1,
    },
  },
  background: {
    enabled: {
      type: Boolean,
      default: false,
    },
    color: {
      type: String,
      default: "#000000",
    },
    opacity: {
      type: Number,
      min: 0,
      max: 1,
      default: 1,
    },
    padding: {
      type: Number,
      min: 0,
      default: 0,
    },
    borderRadius: {
      type: Number,
      min: 0,
      default: 0,
    },
  },
  style: {
    fontFamily: {
      type: String,
      trim: true,
    },
    fontSize: {
      type: Number,
      min: Number.MIN_VALUE,
    },
    fontWeight: {
      type: String,
      trim: true,
    },
    fontStyle: {
      type: String,
      trim: true,
    },
    color: {
      type: String,
      trim: true,
    },
    textAlign: {
      type: String,
      trim: true,
    },
    lineHeight: {
      type: Number,
      min: Number.MIN_VALUE,
    },
    letterSpacing: {
      type: Number,
    },
    textDecoration: {
      type: String,
      trim: true,
    },
    textTransform: {
      type: String,
      trim: true,
    },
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

export default clipSchema;
