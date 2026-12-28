import multer from "multer";
import upload from "../config/multer.config.js";

export const uploadAssetMiddleware = (req, res, next) => {
  const mutlerMiddleware = upload.single("file");

  mutlerMiddleware(req, res, (err) => {
    // Handle Multer errors
    if (err instanceof multer.MulterError) {
      let statusCode = 400;
      let message = "File upload failed";
      let fileError = err.message;

      switch (err.code) {
        case "LIMIT_FILE_SIZE":
          statusCode = 413;
          message = "File size limit exceeded";
          fileError = "The uploaded file is too large.";
          break;

        case "LIMIT_FILE_COUNT":
          message = "Too many files";
          fileError = "Only one file can be uploaded at a time.";
          break;

        case "LIMIT_UNEXPECTED_FILE":
          message = "Unexpected file field";
          fileError = "Use the 'file' field to upload your file.";
          break;

        case "LIMIT_PART_COUNT":
          message = "Too many multipart fields";
          fileError = "The request contains too many parts.";
          break;

        case "LIMIT_FIELD_KEY":
          message = "Field name too long";
          fileError = "A multipart field name is too long.";
          break;

        case "LIMIT_FIELD_VALUE":
          message = "Field value too long";
          fileError = "A multipart field value is too long.";
          break;

        case "LIMIT_FIELD_COUNT":
          message = "Too many fields";
          fileError = "The request contains too many text fields.";
          break;

        default:
          break;
      }

      return res.status(statusCode).json({
        success: false,
        message,
        errors: {
          file: fileError,
        },
      });
    }

    // Handle custom fileFilter errors and other errors
    if (err) {
      return res.status(400).json({
        success: false,
        message: "File upload failed",
        errors: {
          file: err.message || "Unable to process the uploaded file.",
        },
      });
    }

    // Ensure a file was provided
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File is required",
        errors: {
          file: "Please select a file to upload.",
        },
      });
    }

    next();
  });
};
