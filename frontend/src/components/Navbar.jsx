
/**
 * @fileoverview Provides navigation links for the main application pages.
 * @module frontend/components/Navbar
 */

import "./Navbar.css";

/**
 * Navigation bar for the Cleopatra application.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.activePage - The currently active page.
 * @param {Function} props.onNavigate - Function called to navigate to another page.
 * @returns {JSX.Element} The application navigation bar.
 */
function Navbar({ activePage, onNavigate }) {

    // Navigation options.
    const navigationItems = [
        { label: "Home", page: "mainMenu" },
        { label: "Timeline", page: "timeline" },
        { label: "Chatroom", page: "chatbot" },
        { label: "Return to Present", page: "ending" },
        { label: "Start Again", page: "welcome" }
    ];

    return (
        <nav className="navbar">

            {/* Application title */}
            <div className="navbar-logo">
                CLEOPATRA
            </div>

            {/* Navigation links */}
            <div className="navbar-links">
                {navigationItems.map((item) => (
                    <button
                        key={item.page}
                        className={`navbar-link ${
                            activePage === item.page ? "active" : ""
                        }`}
                        onClick={() => onNavigate(item.page)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

        </nav>
    );
}

export default Navbar;
