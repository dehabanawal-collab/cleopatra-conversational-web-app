
import { quizData } from "./chatService.js";

// Randomly select one quiz category.
export function getRandomCategory() {
    const categories = quizData.categories;

    const randomIndex = Math.floor(
        Math.random() * categories.length
    );

    return categories[randomIndex];
}

// Get the questions from a selected category.
export function getQuizQuestions(categoryId) {
    const category = quizData.categories.find(
        item => item.id === categoryId
    );

    if (!category) {
        return null;
    }

    return category.questions;
}

// Check whether the selected answer is correct.
export function checkAnswer(question, selectedAnswer) {
    return selectedAnswer === question.correctAnswer;
}
