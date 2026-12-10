
/**
 * @module backend/controllers/chatController
 * @description Handles incoming chatbot messages and returns
 * the appropriate response from the chatbot service.
 */

import { getAnswer } from "../services/chatService.js";

/**
 * Processes a message sent by the user and returns the chatbot response.
 *
 * Checks that the message is not empty, then calls the chatbot service
 * to find the appropriate answer.
 *
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @returns {Object} JSON response containing the chatbot answer,
 * intent, confidence score, media and link.
 */
export function sendMessage(req, res) {
    const message = req.body.message;
    const userName = req.body.userName;

    console.log("Question received:", message);

    // Check that the user has entered a message.
    if (!message || message.trim() === "") {
        return res.status(400).json({
            answer: "Please enter a question.",
            intent: null,
        });
    }

    // Get the chatbot response from the service.
    const result = getAnswer(message, userName);

    console.log("Chatbot result:", result);

    // Return the chatbot response to the frontend.
    res.json({
        answer: result.text,
        intent: result.intent,
        score: result.score,
        media: result.media || null,
        link: result.link || null
    });
}
