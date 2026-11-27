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