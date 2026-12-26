import mongoose from "mongoose";
import videoModel from "../schema/video.schema.js";

export const getVideoByVideoId = async (videoId) => {
    try {    
        const video = await videoModel.findById(videoId);
        return video;
    } catch (error) {
        throw error;
    }
};