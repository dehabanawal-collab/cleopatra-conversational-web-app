
/**
 * @module backend/routes/chatRoutes
 * @description Defines the API routes for the Cleopatra chatbot.
 */

import express from "express";
import { sendMessage } from "../controllers/chatController.js";

// Create an Express router for chatbot requests.
const router = express.Router();

/**
 * Handles POST requests to the chatbot endpoint.
 * Passes the user's message to the sendMessage controller.
 *
 * @name POST /
 * @function
 * @memberof module:backend/routes/chatRoutes
 * @param {Function} sendMessage - Controller that processes the user's message.
 */
router.post("/", sendMessage);

// Export the chatbot router for use in server.js.
export default router;
