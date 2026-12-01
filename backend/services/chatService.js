
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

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

// Prepare text for matching
function normalise(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .trim()
        .replace(/\s+/g, " ");
}

// Find an answer to the user's question
export function getAnswer(message) {
    const userMessage = normalise(message);

    if (!userMessage) {
        return knowledgeBase.responseRules.emptyInput;
    }

    let bestIntent = null;
    let bestScore = 0;

    // Check every intent in the JSON file
    for (const intent of knowledgeBase.intents) {
        let score = 0;

        // Check example questions
        for (const example of intent.examples || []) {
            const cleanExample = normalise(example);

            if (userMessage === cleanExample) {
                score += 5;
            } else if (
                ` ${userMessage} `.includes(` ${cleanExample} `)
            ) {
                score += 3;
            }
        }

        // Check keywords
        for (const keyword of intent.keywords || []) {
            const cleanKeyword = normalise(keyword);

            if (
                ` ${userMessage} `.includes(` ${cleanKeyword} `)
            ) {
                score += 1;
            }
        }

        // Keep the best matching intent
        if (score > bestScore) {
            bestScore = score;
            bestIntent = intent;
        }
    }

    // Return an answer from the matching intent
    if (bestIntent && bestScore > 0) {
        const answers = bestIntent.answers;

        return answers[
            Math.floor(Math.random() * answers.length)
        ];
    }

    // Use the fallback answers from the JSON
    const fallbacks = knowledgeBase.responseRules.fallback;

    return fallbacks[
        Math.floor(Math.random() * fallbacks.length)
    ];
}
