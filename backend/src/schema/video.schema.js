import mongoose from "mongoose";

export const videoSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: [true, "File name is required."],
    },
    extname: {
      type: String,
      required: [true, "Extension name is required."],
    },
    fileUrl: {
      type: String,
      unique: [true, "File URL should be unique."],
      required: [true, "File URL is required."],
    },
    userId: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required."],
    },
  },
  { timestamps: true },
);

const videoModel = mongoose.model("Video", videoSchema);

export default videoModel;