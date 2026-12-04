
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createBot } from "./chatbot.js";

// Get the current file location
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load Cleopatra's JSON knowledge base
const knowledgeBasePath = path.join(
    __dirname,
    "../data/cleopatra.json"
);

const knowledgeBase = JSON.parse(
    fs.readFileSync(knowledgeBasePath, "utf-8")
);

// Create one chatbot using the knowledge base.
const cleopatraBot = createBot(knowledgeBase);

// Get an answer when the user sends a message.
export function getAnswer(message) {
    return cleopatraBot.reply(message);
}