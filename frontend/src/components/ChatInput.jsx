
/**
 * @fileoverview Provides the chat input field and quiz challenge button.
 * Allows users to send messages to Cleopatra and start a quiz.
 * @module frontend/components/ChatInput
 */

import { useState } from "react";

/**
 * Chat input component.
 *
 * @param {Object} props - Component properties.
 * @param {Function} props.onSend - Function called when a message is submitted.
 * @param {Function} props.onQuiz - Function called when the quiz button is clicked.
 * @param {boolean} props.disabled - Controls whether the input and buttons are disabled.
 * @returns {JSX.Element} The chat input form and quiz challenge button.
 */
function ChatInput({ onSend, onQuiz, disabled }) {
    // Stores the message typed by the user.
    const [message, setMessage] = useState("");

    /**
     * Handles message submission.
     * Prevents empty messages and submissions while the input is disabled.
     *
     * @param {React.FormEvent<HTMLFormElement>} event - Form submission event.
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
                    onChange={(event) => setMessage(event.target.value)}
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
        </div>
    );
}

export default ChatInput;

