import cloudinary from "../config/cloudinary.config.js";

export const uploadAssetService = async (buffer, mimetype) => {
  try {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "auto" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );
      stream.end(buffer);
    });
  } catch (error) {
    throw error;
  }
};
