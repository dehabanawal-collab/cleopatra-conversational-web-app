
import { useEffect, useRef, useState } from "react";
import "../App.css";
import "./Chatbot.css";

// Chatbot page component
function Chatbot({ onBack, userName }) {

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(true);
    const chatConversationRef = useRef(null);

    // Show Cleopatra's welcome message after a short delay
    useEffect(() => {
        const timer = setTimeout(() => {
            setMessages([
                {
                    sender: "cleo",
                    text: `Welcome to my kingdom, ${userName || "Time Traveller"}.
                    What would you like to know about me?`
                }
            ]);

            setIsTyping(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, [userName]);

        // automatic scrolling
    useEffect(() => {
    const chatBox = chatConversationRef.current;

    if (chatBox) {
        chatBox.scrollTo({
        top: chatBox.scrollHeight,
        behavior: "smooth",
        });
    }
    }, [messages, isTyping]);



    // Send the user's message
    function handleSend(event) {
        event.preventDefault();

        const question = input.trim();

        if (question === "" || isTyping) {
            return;
        }

        // Add the user's message
        setMessages((previousMessages) => [
            ...previousMessages,
            {
                sender: "user",
                text: question
            }
        ]);

        setInput("");
        setIsTyping(true);

        // Temporary reply for testing the typing animation
        // We will connect the real conversation logic later
        setTimeout(() => {
            setMessages((previousMessages) => [
                ...previousMessages,
                {
                    sender: "cleo",
                    text: "That is an interesting question. Let me tell you more about my world."
                }
            ]);

            setIsTyping(false);
        }, 1800);
    }

    return (
        <main className="chatbot-page">

            {/* Back button */}
            <button
                className="chat-back-button"
                onClick={onBack}
            >
                ← Back
            </button>

            {/* Chatroom heading */}
            <header className="chatbot-header">
                <h1> 𓋹 CHATROOM 𓋹 </h1>
            </header>

            {/* Privacy notice */}
            <div className="chat-privacy-notice">
                🔒 Your conversation is not saved after you leave.
            </div>

            {/* Conversation area */}
            <section className="chat-conversation" ref={chatConversationRef}>

                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`chat-message ${message.sender}`}
                    >

                        {message.sender === "cleo" && (
                            <span className="chat-avatar">
                                <img 
                                    src="/images/Cleopatra-Avatar.png"
                                    alt="Cleopatra"
                                />
                            </span>
                        )}

                        <div className="chat-message-bubble">
                            {message.text}
                        </div>
                    </div>
                ))}

                {/* Cleopatra typing indicator */}
                {isTyping && (
                    <div className="chat-message cleo">

                            <span className="chat-avatar">
                                <img 
                                    src="/images/Cleopatra-Avatar.png"
                                    alt="Cleopatra"
                                />
                            </span>

                        <div className="chat-message-bubble typing-bubble">
                            <span className="typing-text">
                                Cleopatra is typing
                            </span>

                            <span className="typing-dots">
                                <span>.</span>
                                <span>.</span>
                                <span>.</span>
                            </span>
                        </div>

                    </div>
                )}

            </section>

            {/* Message input */}
            <form
                className="chat-input-area"
                onSubmit={handleSend}
            >
                <input
                    type="text"
                    placeholder="Ask Cleopatra a question..."
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    disabled={isTyping}
                />

                <button
                    type="submit"
                    className="chat-send-button"
                    disabled={isTyping || input.trim() === ""}
                    aria-label="Send message"
                >
                    ➤
                </button>
            </form>

        </main>
    );
}

export default Chatbot;
