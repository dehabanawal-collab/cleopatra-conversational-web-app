
import { useState } from "react";

function ChatInput({ onSend, disabled }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!message.trim() || disabled) return;

    onSend(message);
    setMessage("");
  };

  return (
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
  );
}

export default ChatInput;
