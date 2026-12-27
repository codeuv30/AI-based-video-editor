import { Router } from "express";
import { createProject, deleteProject, getAllProjects, getProjectById, updateProject } from "../controllers/project.controller.js";
import { authenticateUser } from "../middlewares/user.middlewares.js"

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

export default router;