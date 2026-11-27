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