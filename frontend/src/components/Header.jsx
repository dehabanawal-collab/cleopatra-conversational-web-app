
/**
 * @fileoverview Displays the chatbot header, back button and privacy message.
 * @module frontend/components/Header
 */

/**
 * Header component for the Cleopatra chatbot.
 *
 * @param {Object} props - Component properties.
 * @param {Function} props.onBack - Function called when the back button is clicked.
 * @returns {JSX.Element} The chatbot header.
 */
function Header({ onBack }) {
    return (
        <header className="chat-header">

            <button
                className="back-button"
                onClick={onBack}
                aria-label="Go back"
            >
                ← Back
            </button>

            <h1>Chat with Cleopatra</h1>

            <div className="header-lock">
                <span>🔒</span>
                <span>
                    This conversation is private
                    <br />
                    and won't be stored.
                </span>
            </div>

        </header>
    );
}

export default Header;
