import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    let date = Date.now();
    let extname = path.extname(file.originalname);
    
    let fileName = `${date}${extname}`

    cb(null, fileName);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 50, files: 1 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("video/")) {
      cb(null, true);
    } else {
      cb(new Error("Only video files are allowed!"), false);
    }
  },
}).single("video");

export const uploadVideoMiddleware = async (req, res, next) => {
  try {
    upload(req, res, (error) => {
      if (error?.message) {
        return res.status(400).json({
          success: false,
          message: "Multer error occurred during file upload",
          errors: { common: error.message },
        });
      }

      next();
    });
  } catch (error) {
    console.error("Error occurred while uploading video:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
