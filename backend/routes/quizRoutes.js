
/**
 * @module backend/routes/quizRoutes
 * @description Defines the API routes for starting a quiz
 * and checking users' answers.
 */

import express from "express";
import {
    getRandomCategory,
    getQuizQuestions,
    checkAnswer
} from "../services/quizService.js";

// Create an Express router for quiz requests.
const router = express.Router();

/**
 * Starts a new quiz using a randomly selected category.
 *
 * Returns the category information and its questions
 * to the frontend.
 *
 * @name GET /start
 * @function
 * @memberof module:backend/routes/quizRoutes
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
router.get("/start", (req, res) => {
    const category = getRandomCategory();

    res.json({
        categoryId: category.id,
        categoryName: category.name,
        description: category.description,
        questions: category.questions
    });
});

/**
 * Checks whether the user's selected answer is correct.
 *
 * Validates the quiz category, question ID and selected answer
 * before checking the answer.
 *
 * @name POST /answer
 * @function
 * @memberof module:backend/routes/quizRoutes
 * @param {Object} req - Express request object containing
 * questionId, categoryId and selectedAnswer.
 * @param {Object} res - Express response object.
 */
router.post("/answer", (req, res) => {
    const { questionId, categoryId, selectedAnswer } = req.body;

    // Retrieve the questions for the selected category.
    const questions = getQuizQuestions(categoryId);

    // Check whether the quiz category exists.
    if (!questions) {
        return res.status(404).json({
            message: "Quiz category not found."
        });
    }

    // Find the requested question.
    const question = questions.find(
        item => item.id === questionId
    );

    // Validate the question and answer format.
    if (!question || !Number.isInteger(selectedAnswer)) {
        return res.status(400).json({
            message: "Invalid question or answer."
        });
    }

    // Check that the selected answer is within the available options.
    if (
        selectedAnswer < 0 ||
        selectedAnswer >= question.options.length
    ) {
        return res.status(400).json({
            message: "Invalid answer option."
        });
    }

    // Check the selected answer using the quiz service.
    const isCorrect = checkAnswer(question, selectedAnswer);

    // Return the result and explanation to the frontend.
    res.json({
        isCorrect,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation
    });
});

// Export the quiz router for use in server.js.
export default router;
