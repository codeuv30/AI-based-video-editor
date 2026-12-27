import { Router } from "express";
import {
  analyzeVideo,
  downloadVideo,
  editVideo,
  getVideoStatus,
  uploadVideo,
} from "../controllers/video.controller.js";
import { authenticateUser } from "../middlewares/user.middlewares.js";
import { uploadVideoMiddleware } from "../middlewares/video.middlewares.js";

const router = Router();

/**
 * Upload a video for AI-based editing.
 * @route POST /api/v1/videos/upload
 * @method POST
 * @body {FormData} video - The video file to upload.
 * @returns {Object} Uploaded video details and video ID.
 */
router.post("/upload", authenticateUser, uploadVideoMiddleware, uploadVideo);

/**
 * Analyze the uploaded video using AI.
 * @route POST /api/v1/videos/analyze
 * @method POST
 * @body {string} videoId - ID of the uploaded video.
 * @returns {Object} AI-generated video analysis.
 */
router.post("/analyze", analyzeVideo);

/**
 * Generate an edited video based on AI analysis.
 * @route POST /api/v1/videos/edit
 * @method POST
 * @body {string} videoId - ID of the uploaded video.
 * @returns {Object} Editing job details and job ID.
 */
router.post("/edit", editVideo);

/**
 * Get the current status of a video editing job.
 * @route GET /api/v1/videos/status/:id
 * @method GET
 * @body None
 * @returns {Object} Current editing status and progress.
 */
router.get("/status/:id", getVideoStatus);

/**
 * Download the final edited video.
 * @route GET /api/v1/videos/download/:id
 * @method GET
 * @body None
 * @returns {File} Final edited video file.
 */
router.get("/download/:id", downloadVideo);

export default router;