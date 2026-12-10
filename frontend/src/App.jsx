

/**
 * @fileoverview Main application component.
 * Controls navigation between the different pages
 * and stores the visitor's name.
 * @module frontend/App
 */

import { useState } from "react";

// Import the different pages of the application.
import Welcome from "./pages/Welcome";
import TimeTravel from "./pages/TimeTravel";
import Introduction from "./pages/Introduction";
import MainMenu from "./pages/MainMenu";
import Chatbot from "./pages/Chatbot";
import Ending from "./pages/Ending";
import Timeline from "./pages/TimeLine";

// Import the navigation bar.
import Navbar from "./components/Navbar";

/**
 * Main application component.
 * Manages the current page and visitor information.
 *
 * @returns {JSX.Element} The page currently displayed.
 */
function App() {

    // Controls which screen the user sees.
    const [currentPage, setCurrentPage] = useState("welcome");

    // Stores the visitor's name.
    const [name, setVisitorName] = useState("");

    /**
     * Handles navigation between the main pages.
     * Clears the visitor's name when starting a new adventure.
     *
     * @param {string} page - The page to navigate to.
     */
    function handleNavigation(page) {

        // Clear the name when starting a new adventure.
        if (page === "welcome") {
            setVisitorName("");
        }

        setCurrentPage(page);
    }

    // Display the welcome page.
    if (currentPage === "welcome") {
        return (
            <Welcome
                onStart={() => setCurrentPage("timeTravel")}
            />
        );
    }

    // Display the time-travel video.
    if (currentPage === "timeTravel") {
        return (
            <TimeTravel
                onSkip={() => setCurrentPage("introduction")}
            />
        );
    }

    // Display the introduction page.
    if (currentPage === "introduction") {
        return (
            <Introduction
                onBack={() => setCurrentPage("welcome")}
                onContinue={(visitorName) => {
                    setVisitorName(visitorName);
                    setCurrentPage("mainMenu");
                }}
            />
        );
    }

    // Display the main menu.
    if (currentPage === "mainMenu") {
        return (
            <>
                <Navbar
                    activePage="mainMenu"
                    onNavigate={setCurrentPage}
                />

                <MainMenu
                    userName={name}
                    onNavigate={setCurrentPage}
                />
            </>
        );
    }

    // Display the timeline page.
    if (currentPage === "timeline") {
        return (
            <>
                <Navbar
                    activePage="timeline"
                    onNavigate={setCurrentPage}
                />

                <Timeline />
            </>
        );
    }

    // Display the ending page.
    if (currentPage === "ending") {
        return (
            <>
                <Navbar
                    activePage="ending"
                    onNavigate={handleNavigation}
                />

                <Ending
                    userName={name}
                    onRestart={() => handleNavigation("welcome")}
                />
            </>
        );
    }

    // Display the chatbot page.
    return (
        <Chatbot
            userName={name}
            onBack={() => setCurrentPage("mainMenu")}
        />
    );
}

export default App;
