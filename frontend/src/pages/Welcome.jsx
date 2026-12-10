
/**
 * @fileoverview Welcome page for the Cleopatra application.
 * Displays the welcome message and allows the visitor to begin the adventure.
 * @module frontend/pages/Welcome
 */

// Import the CSS file that styles our welcome page
import "../App.css";

/**
 * Welcome page component.
 *
 * @param {Object} props - Component properties.
 * @param {Function} props.onStart - Function called when the visitor starts the adventure.
 * @returns {JSX.Element} The welcome page interface.
 */
function Welcome({ onStart }) {
  return (
    <main className="welcome-page">

      {/* Dark overlay helps the text stand out */}
      <div className="welcome-overlay">

        {/* Main welcome content */}
        <section className="welcome-content">

          {/* Small decorative heading */}
          <p className="welcome-subtitle">
            A journey through time
          </p>

          {/* Main title */}
          <h1>
            Welcome to <span>CLEOPATRA</span>
          </h1>

          {/* Short description */}
          <p className="welcome-description">
            Travel back to ancient Egypt, meet Cleopatra,
            discover her story and explore the world of her time.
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
