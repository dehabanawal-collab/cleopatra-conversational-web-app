
/**
 * @fileoverview Loads Cleopatra's knowledge base and quiz data,
 * combines the chatbot knowledge files, and provides chatbot answers.
 * @module backend/services/chatService
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createBot } from "./chatbot.js";

// Get the current file location.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The JSON files are stored in backend/data.
const dataFolder = path.join(__dirname, "../data");

// Load the main Cleopatra settings and knowledge.
const knowledgeBase = JSON.parse(
    fs.readFileSync(path.join(dataFolder, "cleopatra.json"), "utf-8")
);

// Load the additional knowledge files.
const extraFiles = [
    "personality.json",
    "relationships.json",
    "history.json",
    "daily-life.json",
    "conversation.json"
];

// Add the intents from every file to the main knowledge base.
for (const fileName of extraFiles) {
    const filePath = path.join(dataFolder, fileName);
    const extraKnowledge = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    knowledgeBase.intents.push(...extraKnowledge.intents);
}

/**
 * Quiz data loaded separately from the chatbot knowledge base.
 * @type {Object}
 */
export const quizData = JSON.parse(
    fs.readFileSync(path.join(dataFolder, "quiz.json"), "utf-8")
);

// Create one chatbot using all the knowledge.
const cleopatraBot = createBot(knowledgeBase);

/**
 * Gets a chatbot answer and replaces the name placeholder
 * with the user's name.
 *
 * @param {string} message - The message sent by the user.
 * @param {string} [userName] - The user's name.
 * @returns {Object} The chatbot response.
 */
export function getAnswer(message, userName) {
    const result = cleopatraBot.reply(message);

    if (result.text) {
        result.text = result.text.replaceAll("{name}", userName || "traveller");
    }

    return result;
}

