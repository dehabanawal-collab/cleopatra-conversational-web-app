
import { useEffect, useRef, useState } from "react";
import "../App.css";
import "./Chatbot.css";

// Chatbot page component
function Chatbot({ onBack, userName }) {

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(true);
    const chatConversationRef = useRef(null);
    const [showHearts, setShowHearts] = useState(false);
    const [showAngryEffect, setShowAngryEffect] = useState(false);
    const [showWelcomeTranslation, setShowWelcomeTranslation] = useState(false);
     // Cleopatra's avatar images
    const avatarImages = {
        happy: "/images/cleopatra_happy.png",
        romantic: "/images/cleopatra_romantic.png",
        angry: "/images/cleopatra_angry.png",
        sad: "/images/cleopatra_sad.png",
        normal: "/images/Cleopatra-Avatar.png"
    };
// Find Cleopatra's latest mood
const lastCleopatraMessage = [...messages]
    .reverse()
    .find((message) => message.sender === "cleo");

const currentMood = lastCleopatraMessage?.mood || "normal";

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

        return "normal";
    }

    // Show Cleopatra's welcome message after a short delay
    useEffect(() => {
        const timer = setTimeout(() => {
            setMessages([
                {
                    sender: "cleo",
                    isWelcome: true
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
            const mood = getCleopatraMood(data.intent);
            // Make Cleopatra appear to think before answering
            await new Promise((resolve) => setTimeout(resolve, 1500));
            // Add Cleopatra's answer to the conversation
            setMessages((previousMessages) => [
                ...previousMessages,
                {
                    sender: "cleo",
                    text: data.answer,
                    mood: mood
                }
            ]);
            if (mood === "romantic") {
                setShowHearts(true);

                setTimeout(() => {
                    setShowHearts(false);
                }, 2000);
            }
            if (mood === "angry") {
                setShowAngryEffect(true);

                setTimeout(() => {
                    setShowAngryEffect(false);
                }, 2000);
            }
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

            {/* Back button to leave the chatroom */}
            <button
                className="chat-back-button"
                onClick={onBack}
            >
                ← Leave the Room
            </button>

            {/* Chatroom header */}
            <header className="chatbot-header">
                <h1> 𓋹 CHATROOM 𓋹 </h1>
            </header>

            {/* Privacy notice */}
            <div className="chat-privacy-notice">
                🔒 Your conversation is not saved after you leave.
            </div>

            {/*Conversation area*/}
            <section 
                className={`chat-conversation mood-${currentMood} ${showAngryEffect ? "angry-effect" : ""}`}
                ref={chatConversationRef}
            >
                {/* Show hearts temporarily during romantic answers */}
                {showHearts && (
                    <div className="heart-animation">
                        <span>♥</span>
                        <span>♥</span>
                        <span>♥</span>
                        <span>♥</span>
                        <span>♥</span>
                    </div>
                )}
                
                {/* Display conversation messages */}
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`chat-message ${message.sender}`}
                    >

                    {message.sender === "cleo" && (
                        <span className="chat-avatar">
                            <img
                                src={avatarImages[message.mood] || avatarImages.normal}
                                alt="Cleopatra"
                            />
                        </span>
                    )}

                    <div className="chat-message-content">
                        <div className={`chat-message-bubble ${message.isWelcome ? "welcome-bubble" : ""}`}>
                            {message.isWelcome ? (
                                <div className="hieroglyphic-text">
                                    𓂀 𓇳 𓆣 𓋹 𓊹 𓅓
                                    <br />
                                    𓆑 𓂋 𓈖 𓏏 𓇋 𓅱
                                </div>
                            ) : (
                                message.text
                            )}
                        </div>

                        {message.isWelcome && (
                            <div className="welcome-translation">
                                <button
                                    type="button"
                                    className="translate-button"
                                    onClick={() =>
                                        setShowWelcomeTranslation(!showWelcomeTranslation)
                                    }
                                >
                                    {showWelcomeTranslation
                                        ? "Hide translation"
                                        : "Translate to English"}
                                </button>

                                {showWelcomeTranslation && (
                                    <p>
                                        Welcome to my kingdom, {userName || "Time Traveller"}.
                                        What would you like to know about me?
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                ))}      

                {/* Show typing animation when Cleopatra is thinking */}
                {isTyping && (
                    <div className="chat-message cleo">

                            <span className="chat-avatar">
                                <img 
                                    src={avatarImages.normal}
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
