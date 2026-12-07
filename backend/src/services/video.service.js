import { v2 as cloudinary } from "cloudinary";
import CONFIG from "../config/config.js";
import path from "path";
import fs from "fs/promises"

cloudinary.config({
  cloud_name: CONFIG.CLOUDINARY_CLOUD_NAME,
  api_key: CONFIG.CLOUDINARY_API_KEY,
  api_secret: CONFIG.CLOUDINARY_API_SECRET,
});

export const uploadVideoService = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(path.resolve(file.path), {
      resource_type: "video",
    });

    await fs.unlink(path.resolve(file.path));

    return result.secure_url;
  } catch (error) {
    console.log("An error occured while upload video to cloudinary: ", error);
    throw new Error("An error occured while uploading the video.");
  }
};
