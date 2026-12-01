import { getAnswer } from "../services/chatService.js";

export function sendMessage(req, res) {
    const message = req.body.message;

    if (!message || message.trim() === "") {
        return res.status(400).json({
            answer: "Please enter a question."
        });
    }

    const answer = getAnswer(message);

    res.json({
        answer: answer
    });
}