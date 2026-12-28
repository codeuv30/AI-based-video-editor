
import multer from "multer";

const allowedMimeTypes = [
  "video/mp4",
  "video/quicktime",
  "video/webm",

  "audio/mpeg",
  "audio/wav",
  "audio/aac",
  "audio/mp4",

  "image/jpeg",
  "image/png",
  "image/webp",
];

const storage = multer.memoryStorage();

const upload = multer({
  storage,

  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB
    files: 1,
    fields: 0,
    parts: 1,
  },

  fileFilter: (req, file, callback) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(
        new Error("Unsupported file type. Upload a video, audio, or image."),
      );
    }

    callback(null, true);
  },
});

export default upload;
