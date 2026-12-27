import { Router } from 'express';
import { getMe, loginUser, logout, registerUser } from '../controllers/user.controller.js';
import { authenticateUser } from "../middlewares/user.middlewares.js";

const router = Router();

/**
 * Get the currently authenticated user's details.
 * @route GET /api/v1/users/me
 * @method GET
 * @middleware authenticateUser
 * @returns {Object} Authenticated user's details.
 */

router.get("/me", authenticateUser, getMe);

/**
 * Register a new user account.
 * @route POST /api/v1/users/register
 * @method POST
 * @body {String} username - The user's username.
 * @body {String} email - The user's email address.
 * @body {String} password - The user's password.
 * @returns {Object} Newly registered user details and authentication token.
 */
router.post("/register", registerUser);

/**
 * Log in an existing user.
 * @route POST /api/v1/users/login
 * @method POST
 * @body {String} email - The user's registered email address.
 * @body {String} password - The user's password.
 * @returns {Object} Authenticated user details and authentication token.
 */
router.post("/login", loginUser);

/**
 * Log in an existing user.
 * @route GET /api/v1/users/logout
 * @method POST
 * @cookie {String} token - The user's jwt-token.
 */
router.get("/logout", logout)

export default router;