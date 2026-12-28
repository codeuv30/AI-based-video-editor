import { Router } from "express";
import {
  createProject,
  deleteAsset,
  deleteProject,
  getAllProjects,
  getProjectById,
  updateProject,
  uploadAsset,
} from "../controllers/project.controller.js";
import { authenticateUser } from "../middlewares/user.middlewares.js";
import { uploadAssetMiddleware } from "../middlewares/project.middlewares.js";

const router = Router();

/**
 * Create a project
 * @route POST /api/v1/projects
 * @method POST
 * @cookie {String} token - The user's jwt-token.
 */
router.post("/", authenticateUser, createProject);

/**
 * Get all projects of the authenticated user
 * @route GET /api/v1/projects
 * @method GET
 * @cookie {String} token - The user's jwt-token.
 */
router.get("/", authenticateUser, getAllProjects);

/**
 * Get a project by ID
 * @route GET /api/v1/projects/:projectId
 * @method GET
 * @cookie {String} token - The user's jwt-token.
 */
router.get("/:projectId", authenticateUser, getProjectById);

/**
 * Update a project
 * @route PATCH /api/v1/projects/:projectId
 * @method PATCH
 * @cookie {String} token - The user's jwt-token.
 */
router.patch("/:projectId", authenticateUser, updateProject);

/**
 * Delete a project
 * @route DELETE /api/v1/projects/:projectId
 * @method DELETE
 * @cookie {String} token - The user's jwt-token.
 */
router.delete("/:projectId", authenticateUser, deleteProject);

/**
 * @route POST /api/v1/projects/:projectId/assets
 * @description Uploads a video, audio, or image asset to a project.
 * @access Private
 * @param {string} projectId - ID of the project receiving the asset.
 * @body {File} file - The video, audio, or image file (multipart/form-data).
 * @returns {Object} Newly uploaded asset with its metadata and generated ID.
 */
router.post(
  "/:projectId/assets",
  authenticateUser,
  uploadAssetMiddleware,
  uploadAsset,
);

/**
 * @route DELETE /api/v1/projects/:projectId/assets/:assetId
 * @description Deletes an asset from a project.
 * @access Private
 * @param {string} projectId - ID of the project containing the asset.
 * @param {string} assetId - ID of the asset to delete.
 * @returns {Object} Updated project with the asset removed.
 */
router.delete(
  "/:projectId/assets/:assetId",
  authenticateUser,
  deleteAsset,
);

export default router;
