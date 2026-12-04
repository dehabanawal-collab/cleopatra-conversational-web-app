
import { useEffect, useRef, useState } from "react";
import "../App.css";
import "./Chatbot.css";

// Chatbot page component
function Chatbot({ onBack, userName }) {

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(true);
    const chatConversationRef = useRef(null);


    // Add cleopatra's mood based on the intent of the user's question
    function getCleopatraMood(intent) {
        const moods = {
            happy: [
                "greeting",
                "how_are_you",
                "compliment",
                "thanks",
                "achievements"
            ],
            romantic: [
                "caesar",
                "antony",
                "love",
                "romance"
            ],
            angry: [
                "octavian",
                "actium",
                "betrayal",
                "enemies",
                "insult"
            ],
            sad: [
                "death",
                "caesar_death",
                "tomb",
                "loss"
            ]
        };

        for (const [mood, intents] of Object.entries(moods)) {
            if (intents.includes(intent)) {
                return mood;
            }
        }

        return "happy";
    }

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



    // Send the user's message to the backend 
    async function handleSend(event) {
        event.preventDefault();

        const question = input.trim();

        if (question === "" || isTyping) {
            return;
        }

        // Add the user's message to the conversation 
        setMessages((previousMessages) => [
            ...previousMessages,
            {
                sender: "user",
                text: question
            }
        ]);

        setInput("");
        setIsTyping(true);

        // send the question to the express backend 
        try {
            const response = await fetch (
                "http://localhost:4000/api/chat",
                {    

                    method: "POST",
                    headers:{
                        "content-Type":"application/json"
                },
                body: JSON.stringify({
                    message:question
                })
            }

        );

               // Check if the request was successful
            if (!response.ok) {
                throw new Error("The server could not answer.");
            }

            // Receive Cleopatra's answer
            const data = await response.json();
            console.log("Cleopatra response:", data);
            // Make Cleopatra appear to think before answering
            await new Promise((resolve) => setTimeout(resolve, 1500));
            // Add Cleopatra's answer to the conversation
            setMessages((previousMessages) => [
                ...previousMessages,
                {
                    sender: "cleo",
                    text: data.answer,
                    mood: getCleopatraMood(data.intent)
                }
            ]);

        } catch (error) {
            // Show an error if the backend is not available
            setMessages((previousMessages) => [
                ...previousMessages,
                {
                    sender: "cleo",
                    text: "The connection to my kingdom has been lost. Please try again in a moment."
                }
            ]);

            console.error("Chat error:", error);

        } finally {
            // Stop the typing animation
            setIsTyping(false);
        }
    }

    return (
        <main className="chatbot-page">

            {/* Back button */}
            <button
                className="chat-back-button"
                onClick={onBack}
            >
                ← Leave the Room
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
