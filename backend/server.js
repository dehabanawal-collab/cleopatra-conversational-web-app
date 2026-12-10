
/**
 * @module backend/server
 * @description Main entry point for the Cleopatra Express backend.
 * Configures middleware, registers API routes and starts the server.
 */

import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chatRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";

// Create the Express application.
const app = express();

// Allow the frontend to communicate with the backend.
app.use(cors());

// Allow the server to receive JSON data in requests.
app.use(express.json());

// Register the chatbot API routes.
app.use("/api/chat", chatRoutes);

// Register the quiz API routes.
app.use("/api/quiz", quizRoutes);

/**
 * Simple test route to check that the backend is running.
 *
 * @name GET /
 * @function
 * @memberof module:backend/server
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @returns {Object} JSON message confirming that the backend is running.
 */
app.get("/", (req, res) => {
    res.json({
        message: "Cleopatra backend is running!"
    });
});

// Start the backend server on port 4000.
app.listen(4000, () => {
    console.log("Cleopatra API running at http://localhost:4000");
});
