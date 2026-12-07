import path from "path";

import { uploadVideoService } from "../services/video.service.js";
import { videoValidator } from "../validators/video.validator.js";
import videoModel from "../schema/video.schema.js"

export const uploadVideo = async (req, res) => {
    const result = await uploadVideoService(req.file);

    console.log(path.basename(result), path.extname(result), result, req.user.id);

    const videoConfig = {
        filename: path.basename(result),
        extname: path.extname(result),
        fileUrl: result,
        userId: req.user.id,
    }

    const validate = videoValidator.safeParse(videoConfig);

    if (!validate.success) {
      const errors = {};
      validate.error.issues.forEach(
        (issue) => (errors[issue.path[0]] = issue.message),
      );
      return res
        .status(400)
        .json({ success: false, message: "Validation failed", errors });
    }

    const video = await videoModel.create(videoConfig);

    return res.status(200).json({
        success: true,
        message: "Successfully uploaded the video",
        video: videoConfig
    });
};

export const analyzeVideo = async (req, res) => {};
export const editVideo = async (req, res) => {};
export const getVideoStatus = async (req, res) => {};
export const downloadVideo = async (req, res) => {};