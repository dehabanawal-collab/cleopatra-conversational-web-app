
/**
 * @fileoverview Displays individual chat messages with the correct avatar.
 * @module frontend/components/ChatMessage
 */

/**
 * Displays a message from Cleopatra or the user.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.sender - Identifies who sent the message.
 * @param {string} props.text - The message content.
 * @returns {JSX.Element} A chat message with the appropriate avatar.
 */
function ChatMessage({ sender, text }) {
    const isCleopatra = sender === "cleopatra";

    return (
        <div className={`message-row ${sender}`}>

            {isCleopatra && (
                <div className="cleopatra-avatar">
                    👑
                </div>
            )}

            <div className="message-bubble">
                {text}
            </div>

            {!isCleopatra && (
                <div className="user-avatar">
                    👤
                </div>
            )}

        </div>
    );
}

export default ChatMessage;
