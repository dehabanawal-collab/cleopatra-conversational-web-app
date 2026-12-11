
/**
 * @fileoverview Provides the chat input field and quiz challenge button.
 * Allows users to send messages to Cleopatra and start a quiz.
 * @module frontend/components/ChatInput
 */

import { useState } from "react";

function ChatInput({ onSend, onQuiz, disabled }) {
    const [message, setMessage] = useState("");

    // Maximum message limits.
    const MAX_WORDS = 50;
    const MAX_CHARACTERS = 50;

    // Count the words in the message.
    const wordCount = message.trim()
        ? message.trim().split(/\s+/).length
        : 0;

    /**
     * Updates the message without exceeding the limits.
     */
    const handleMessageChange = (event) => {
        const newMessage = event.target.value;

        const newWordCount = newMessage.trim()
            ? newMessage.trim().split(/\s+/).length
            : 0;

        if (
            newMessage.length <= MAX_CHARACTERS &&
            newWordCount <= MAX_WORDS
        ) {
            setMessage(newMessage);
        }
    };

    /**
     * Sends the message to Cleopatra.
     */
    const handleSubmit = (event) => {
        event.preventDefault();

        if (!message.trim() || disabled) return;

        onSend(message);
        setMessage("");
    };

    return (
        <div className="chat-input-container">

            <button
                type="button"
                className="quiz-challenge-button"
                onClick={onQuiz}
                disabled={disabled}
            >
                ⚔ Challenge Cleopatra
            </button>

            <form className="chat-input-form" onSubmit={handleSubmit}>

                <input
                    type="text"
                    value={message}
                    onChange={handleMessageChange}
                    maxLength={MAX_CHARACTERS}
                    placeholder="Type your question..."
                    aria-label="Your message"
                    disabled={disabled}
                />

                <button
                    type="submit"
                    disabled={!message.trim() || disabled}
                    aria-label="Send message"
                >
                    ➤
                </button>

            </form>

            <small>
                {wordCount}/{MAX_WORDS} words |
                {" "}{message.length}/{MAX_CHARACTERS} characters
            </small>

        </div>
    );
}

export default ChatInput;
