
// Import the CSS file that styles our welcome page
import "../App.css";

// Welcome page component
function Welcome({ onStart }) {
  return (
    <main className="welcome-page">

      {/* Dark overlay helps the text stand out */}
      <div className="welcome-overlay">

        {/* Main welcome content */}
        <section className="welcome-content">

          {/* Small decorative heading */}
          <p className="welcome-subtitle">
            AN INTERACTIVE HISTORICAL EXPERIENCE
          </p>

          {/* Main title */}
          <h1>
            Welcome to <span>CLEOPATRA</span>
          </h1>

          {/* Short description */}
          <p className="welcome-description">
            Discover my story, explore ancient Egypt,
            ask questions and test your knowledge.
          </p>

          {/* Button takes the user to the next screen */}
          <button
            className="begin-button"
            onClick={onStart}
          >
            Begin Adventure <span>→</span>
          </button>

        </section>
      </div>
    </main>
  );
}

// Make this component available to other files
export default Welcome;