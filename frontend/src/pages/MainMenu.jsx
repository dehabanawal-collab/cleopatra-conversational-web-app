
/**
 * @fileoverview Main menu page offering visitors access to the timeline
 * and Cleopatra's chatbot.
 * @module frontend/pages/MainMenu
 */

import "./MainMenu.css";

/**
 * Main menu component.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.userName - Name of the current visitor.
 * @param {Function} props.onNavigate - Function used to navigate to another page.
 * @returns {JSX.Element} The main menu interface.
 */
function MainMenu({ userName, onNavigate }) {

    return (
        <div className="main-menu-page">

            {/* Welcome message */}
            <div className="main-menu-heading">
                <p className="main-menu-subtitle">
                    WELCOME TO THE KINGDOM OF EGYPT
                </p>

                <h1>Welcome, {userName || "Time Traveller"}!</h1>

                <p>
                    Your journey through Ancient Egypt begins here.
                    What would you like to discover first?
                </p>
            </div>

            {/* Two experience cards */}
            <div className="experience-cards">

                {/* Timeline card */}
                <div className="experience-card timeline-card">
                    <div className="experience-card-content">
                        <h2>Explore the Timeline</h2>

                        <p>
                            Discover the important events of Cleopatra's
                            life, her reign and her legacy.
                        </p>

                        <button
                            onClick={() => onNavigate("timeline")}
                        >
                            Explore History →
                        </button>
                    </div>
                </div>

                {/* Chatroom card */}
                <div className="experience-card chatroom-card">
                    <div className="experience-card-content">
                        <h2>Meet Cleopatra</h2>

                        <p>
                            Enter the royal chatroom and speak directly
                            with Cleopatra. Ask her questions and discover
                            her story.
                        </p>

                        <button
                            onClick={() => onNavigate("chatbot")}
                        >
                            Meet Cleopatra →
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default MainMenu;
