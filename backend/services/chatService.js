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

// Load the quiz questions separately.
export const quizData = JSON.parse(
    fs.readFileSync(path.join(dataFolder, "quiz.json"), "utf-8")
);

// Create one chatbot using all the knowledge.
const cleopatraBot = createBot(knowledgeBase);

// Get an answer when the user sends a message.
export function getAnswer(message, userName) {
    const result = cleopatraBot.reply(message);

        if (result.text) {
        result.text = result.text.replaceAll("{name}", userName || "traveller");
    }

    return result;
}
 

