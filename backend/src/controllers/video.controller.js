import { uploadVideoService } from "../services/video.service.js";

export const uploadVideo = async (req, res) => {
    const result = await uploadVideoService(req.file);

    console.log(result);

    return res.status(200).json({
        success: true,
        message: "Successfully uploaded the video",
        url: result
    });
};

export const analyzeVideo = async (req, res) => {};
export const editVideo = async (req, res) => {};
export const getVideoStatus = async (req, res) => {};
export const downloadVideo = async (req, res) => {};