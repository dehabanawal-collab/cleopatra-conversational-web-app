
import express from "express";
import {
    getRandomCategory,
    getQuizQuestions,
    checkAnswer
} from "../services/quizService.js";

const router = express.Router();

// Start a new quiz with a randomly selected category.
router.get("/start", (req, res) => {
    const category = getRandomCategory();

    res.json({
        categoryId: category.id,
        categoryName: category.name,
        description: category.description,
        questions: category.questions
    });
});

// Check the user's answer.
router.post("/answer", (req, res) => {
    const { questionId, categoryId, selectedAnswer } = req.body;

    const questions = getQuizQuestions(categoryId);

    if (!questions) {
        return res.status(404).json({
            message: "Quiz category not found."
        });
    }

    const question = questions.find(
        item => item.id === questionId
    );

    if (!question || !Number.isInteger(selectedAnswer)) {
        return res.status(400).json({
            message: "Invalid question or answer."
        });
    }

    if (
        selectedAnswer < 0 ||
        selectedAnswer >= question.options.length
    ) {
        return res.status(400).json({
            message: "Invalid answer option."
        });
    }

    const isCorrect = checkAnswer(question, selectedAnswer);

    res.json({
        isCorrect,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation
    });
});

export default router;
