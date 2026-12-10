
/**
 * @fileoverview Provides functions for selecting quiz categories,
 * retrieving quiz questions, and checking answers.
 * @module backend/services/quizService
 */

import { quizData } from "./chatService.js";

/**
 * Randomly selects one quiz category.
 *
 * @returns {Object} A randomly selected quiz category.
 */
export function getRandomCategory() {
    const categories = quizData.categories;

    const randomIndex = Math.floor(
        Math.random() * categories.length
    );

    return categories[randomIndex];
}

/**
 * Gets the questions from a selected quiz category.
 *
 * @param {string} categoryId - The ID of the selected category.
 * @returns {Object[]|null} The category's questions, or null if the category does not exist.
 */
export function getQuizQuestions(categoryId) {
    const category = quizData.categories.find(
        item => item.id === categoryId
    );

    if (!category) {
        return null;
    }

    return category.questions;
}

/**
 * Checks whether the selected answer is correct.
 *
 * @param {Object} question - The quiz question containing the correct answer.
 * @param {number} selectedAnswer - The answer selected by the user.
 * @returns {boolean} True if the answer is correct; otherwise, false.
 */
export function checkAnswer(question, selectedAnswer) {
    return selectedAnswer === question.correctAnswer;
}
