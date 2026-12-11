
/**
 * @fileoverview Main Cleopatra chatbot page.
 * Manages conversations, chatbot responses, mood effects,
 * welcome messages and the interactive quiz.
 * @module frontend/pages/Chatbot
 */
import { useEffect, useRef, useState } from "react";
import "../App.css";
import "./Chatbot.css";

/**
 * Main chatbot page component.
 * Manages the conversation with Cleopatra and the quiz system.
 *
 * @param {Object} props - Component properties.
 * @param {Function} props.onBack - Function to return to the main menu.
 * @param {string} props.userName - Name of the current visitor.
 * @returns {JSX.Element} The complete chatbot interface.
 */
function Chatbot({ onBack, userName }) {

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const MAX_WORDS = 50;
    const MAX_CHARACTERS = 100;
    const [isTyping, setIsTyping] = useState(true);
    const chatConversationRef = useRef(null);
    const [showHearts, setShowHearts] = useState(false);
    const [showAngryEffect, setShowAngryEffect] = useState(false);
    const [showWelcomeTranslation, setShowWelcomeTranslation] = useState(false);
    // Quiz states
    const [quizStarted, setQuizStarted] = useState(false);
    const [quizInvitation, setQuizInvitation] = useState(false);
    const [quizData, setQuizData] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [quizScore, setQuizScore] = useState(0);
    const [quizFinished, setQuizFinished] = useState(false);
    const [quizFeedback, setQuizFeedback] = useState("");
    const [quizAnswered, setQuizAnswered] = useState(false);
    const [isQuizLoading, setIsQuizLoading] = useState(false);
    const [showQuizWarning, setShowQuizWarning] = useState(false);
    // Count the words typed by the user.
    const wordCount = input.trim()
    ? input.trim().split(/\s+/).length
    : 0;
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

/**
 * Determines Cleopatra's mood based on the chatbot intent.
 *
 * @param {string} intent - The intent detected by the chatbot.
 * @returns {string} Cleopatra's mood.
 */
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
    }, [messages, isTyping, quizFeedback, quizAnswered, currentQuestion, quizFinished]);
// show a warning message if the user tries to send a message while the quiz is active
    useEffect(() => {
        if (showQuizWarning) {
            const timer = setTimeout(() => {
                setShowQuizWarning(false);
            }, 2500);

            return () => clearTimeout(timer);
        }
    }, [showQuizWarning]);

/**
 * Sends the user's message to the backend and displays Cleopatra's response.
 * Handles loading states, mood effects and connection errors.
 *
 * @param {React.FormEvent<HTMLFormElement>} event - Form submission event.
 * @returns {Promise<void>} Completes when the response has been processed.
 */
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
            const response = await fetch ("/api/chat", {    

                    method: "POST",
                    headers:{
                        "content-Type":"application/json"
                },
                body: JSON.stringify({
                    message: question,
                    userName: userName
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
                    mood: mood,
                    media: data.media,
                    link: data.link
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
/**
 * Displays Cleopatra's invitation to participate in the quiz.
 */
// Open Cleopatra's quiz invitation
function handleQuizInvitation() {

    if (quizInvitation || quizStarted || isTyping) {
        return;
    }

    setQuizInvitation(true);

    setMessages((previousMessages) => [
        ...previousMessages,
        {
            sender: "cleo",
            text: "You seem curious about my kingdom, stranger! Would you dare to test your knowledge of Ancient Egypt?"
        }
    ]);
}
/**
 * Requests a random quiz category and its questions from the backend.
 * Initialises the quiz states and handles errors.
 *
 * @returns {Promise<void>} Completes when the quiz has been initialised.
 */
// Start the quiz by requesting a random category from the backend
async function startQuiz() {

    setQuizInvitation(false);
    setIsQuizLoading(true);
    setIsTyping(true);
    setQuizAnswered(false);

    try {
        const response = await fetch(
            "/api/quiz/start"
        );

        if (!response.ok) {
            throw new Error("Could not start the quiz.");
        }

        const data = await response.json();

        setQuizData(data);
        setCurrentQuestion(0);
        setQuizScore(0);
        setQuizFinished(false);
        setQuizFeedback("");
        setQuizStarted(true);
        setQuizAnswered(false);

    } catch (error) {
        console.error("Quiz error:", error);

        setMessages((previousMessages) => [
            ...previousMessages,
            {
                sender: "cleo",
                text: "It seems my royal challenge cannot begin at the moment. Please try again later."
            }
        ]);

    } finally {
        setIsQuizLoading(false);
        setIsTyping(false);
    }
}

/**
 * Sends the selected answer to the backend for checking.
 * Updates the score and displays feedback.
 *
 * @param {number} selectedAnswer - Index of the answer selected by the user.
 * @returns {Promise<void>} Completes when the answer has been checked.
 */
// Check the user's selected answer
async function handleQuizAnswer(selectedAnswer) {

    if (
        !quizData ||
        !quizData.questions[currentQuestion] ||
        quizAnswered
    ) {
        return;
    }

    setQuizAnswered(true);

    const question = quizData.questions[currentQuestion];

    try {
        const response = await fetch(
            "/api/quiz/answer",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    questionId: question.id,
                    categoryId: quizData.categoryId,
                    selectedAnswer: selectedAnswer
                })
            }
        );

        if (!response.ok) {
            throw new Error("Could not check the answer.");
        }

        const result = await response.json();

        if (result.isCorrect) {
            setQuizScore((previousScore) => previousScore + 1);
            setQuizFeedback("Correct! " + result.explanation);
        } else {
            setQuizFeedback(
                "Not quite! The correct answer is: " +
                question.options[result.correctAnswer] +
                ". " +
                result.explanation
            );
        }

    } catch (error) {
        console.error("Answer error:", error);

        setQuizAnswered(false);

        setQuizFeedback("I cannot check your answer at the moment. Please try again.");
    }
}
    
/**
 * Moves to the next quiz question or finishes the quiz.
 * Displays the final score and Cleopatra's result message.
 */
// Move to the next question or finish the quiz
function handleNextQuestion() {

    if (currentQuestion < quizData.questions.length - 1) {

        setCurrentQuestion((previousQuestion) => previousQuestion + 1);
        setQuizFeedback("");
        setQuizAnswered(false);

    } else {

       // Prepare Cleopatra's final quiz message.
        const totalQuestions = quizData.questions.length;
        const quizPassed = quizScore >= 4;

        const finalMessage =
            "𓋹 Royal Challenge Completed! 𓋹\n\n" +
            "You scored " + quizScore + " out of " + totalQuestions + ".\n\n" +
            (quizPassed
                ? "Impressive! You have a sharp mind, stranger. Perhaps you are worthy of standing among the scholars of Alexandria!"
                : "Hmph! I expected greater knowledge from you. You have much to learn before you can impress the Queen of Egypt!");

        // Add the result to the normal conversation.
        setMessages((previousMessages) => [
            ...previousMessages,
            {
                sender: "cleo",
                text: finalMessage,
                mood: quizPassed ? "happy" : "angry",
                isQuizResult: true,
                quizPassed: quizPassed
            }
        ]);

        setQuizFinished(false);
        setQuizStarted(false);
        setQuizFeedback("");
        setQuizAnswered(false);
    }
}
        
/**
 * Ends the quiz and resets its states.
 * Returns the user to the normal conversation.
 */
// End the quiz and return to normal conversation
function endQuiz() {
    setQuizStarted(false);
    setQuizInvitation(false);
    setQuizFinished(false);
    setQuizData(null);
    setQuizFeedback("");
    setQuizAnswered(false);
    setQuizScore(0);
    setCurrentQuestion(0);
    setIsTyping(false);
}

/**
 * Closes the quiz invitation and displays Cleopatra's response.
 */
// Close the quiz invitation
function declineQuiz() {

    setQuizInvitation(false);

    setMessages((previousMessages) => [
        ...previousMessages,
        {
            sender: "cleo",
            text: "Very well, stranger. My challenge shall remain here whenever you are ready!"
        }
    ]);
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

            <div className="chat-conversation-wrapper">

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

                            {/* Display the text bubble only when there is text */}
                            {(message.text || message.isWelcome) && (
                                <div className={`chat-message-bubble ${
                                    message.isWelcome
                                        ? "welcome-bubble"
                                        : message.isQuizResult
                                        ? (message.quizPassed ? "quiz-result-success" : "quiz-result-failure")
                                        : ""
                                }`}>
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
                            )}

                            {/* Display movie poster if available */}
                            {message.media && (
                                <div className="chat-media">
                                    <img
                                        src={message.media.imageUrl}
                                        alt={message.media.imageAlt}
                                    />
                                </div>
                            )}

                            {/* Display Spotify link if available */}
                            {message.link && (
                                <a
                                    href={message.link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="chat-external-link"
                                >
                                    🎵 {message.link.label}
                                </a>
                            )}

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
      


                
                {/* Quiz invitation choices */}
                {quizInvitation && (
                    <div className="quiz-invitation-buttons">

                        <button
                            type="button"
                            onClick={startQuiz}
                        >
                            ⚔ Challenge accepted!
                        </button>

                        <button
                            type="button"
                            onClick={declineQuiz}
                        >
                            Perhaps later
                        </button>

                    </div>
                )}


                {/* Display the quiz */}
                {quizStarted && quizData && (
                    <div className="quiz-container">

                        <h3>{quizData.categoryName}</h3>

                        <p className="quiz-progress">
                            Question {currentQuestion + 1} of {quizData.questions.length}
                        </p>

                        <h4>
                            {quizData.questions[currentQuestion].question}
                        </h4>

                        <div className="quiz-options">
                            {quizData.questions[currentQuestion].options.map(
                                (option, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => handleQuizAnswer(index)}
                                        disabled={quizAnswered}
                                    >
                                        {option}
                                    </button>
                                )
                            )}
                        </div>

                        {quizFeedback && (
                            <div className="quiz-feedback">
                                {quizFeedback}
                            </div>
                        )}

                        {quizAnswered && (
                            <button
                                type="button"
                                className="quiz-next-button"
                                onClick={handleNextQuestion}
                            >
                                {currentQuestion === quizData.questions.length - 1
                                    ? "Finish Challenge"
                                    : "Next Question"}
                            </button>
                        )}

                    </div>
                )}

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
                {/* Challenge Cleopatra / End Challenge button */}
                <button
                    type="button"
                    className={`quiz-challenge-button ${quizStarted ? "quiz-active-button" : ""}`}
                    onClick={quizStarted ? endQuiz : handleQuizInvitation}
                    disabled={isTyping || quizInvitation || isQuizLoading}
                >
                    {quizStarted ? "✕ End Challenge" : "⚔ Challenge Cleopatra"}
                </button>

            </div>

            {/* Quiz warning message */}
            {showQuizWarning && (
                <p className="quiz-warning-message">
                    ⚠ You need to end the quiz first, cheater! 😉
                </p>
            )}

            {/* Message input */}
            <form
                className="chat-input-area"
                onSubmit={handleSend}
            >
                <input
                    type="text"
                    placeholder="Ask Cleopatra a question..."
                    value={input}
                    maxLength={MAX_CHARACTERS}
                    onChange={(event) => {
                        if (quizStarted) {
                            setShowQuizWarning(true);
                            return;
                        }

                        const newMessage = event.target.value;

                        const newWordCount = newMessage.trim() === ""
                            ? 0
                            : newMessage.trim().split(/\s+/).length;

                        if (newWordCount <= MAX_WORDS) {
                            setShowQuizWarning(false);
                            setInput(newMessage);
                        }
                    }}
                    disabled={isTyping}
                    aria-label="Ask Cleopatra a question"
                />

                <button
                    type="submit"
                    className="chat-send-button"
                    disabled={isTyping || quizStarted || input.trim() === ""}
                    aria-label="Send message"
                >
                    ➤
                </button>
            </form>

            <p className="chat-word-counter">
                {wordCount}/{MAX_WORDS} words
            </p>
        </main>
    );
}

export default Chatbot;
