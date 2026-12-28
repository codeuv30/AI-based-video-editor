import path from "path";

import { videoValidator } from "../validators/video.validator.js";
import videoModel from "../schema/video.schema.js"
import { getVideoByVideoId } from "../dao/video.dao.js";
import { downloadVideoFromUrl } from "../utils/video.util.js";

export const analyzeVideo = async (req, res) => {
    
};

export const editVideo = async (req, res) => {};
export const getVideoStatus = async (req, res) => {};
export const downloadVideo = async (req, res) => {};