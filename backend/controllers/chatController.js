import { getAnswer } from "../services/chatService.js";

export function sendMessage(req, res) {
    const message = req.body.message;
    const userName = req.body.userName;
    console.log("Question received:", message);

    if (!message || message.trim() === "") {
        return res.status(400).json({
            answer: "Please enter a question.",
            intent: null,
        });
    }

    
    const result = getAnswer(message, userName);
    console.log("Chatbot result:", result);
    
    res.json({
        answer: result.text,
        intent: result.intent,
        score: result.score,
        media: result.media || null,
        link: result.link || null
    });
}
