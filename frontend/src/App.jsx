
import { useState } from "react";

// Importing the different pages of the application
import Welcome from "./pages/Welcome";
import TimeTravel from "./pages/TimeTravel";
import Introduction from "./pages/Introduction";
import MainMenu from "./pages/MainMenu";
import Chatbot from "./pages/Chatbot";
import Ending from "./pages/Ending";
// Import navigation bar
import Navbar from "./components/Navbar";

// Main application component
function App() {

  // Controls which screen the user sees
  const [currentPage, setCurrentPage] = useState("welcome");

// stores the visitor name
  const[name, setVisitorName]= useState("");

    // Handles navigation between the main pages
    function handleNavigation(page) {

        // Clear the name when starting a new adventure
        if (page === "welcome") {
            setVisitorName("");
        }

        setCurrentPage(page);
    }

    // Display the welcome page
    if (currentPage === "welcome") {
        return (
            <Welcome
                onStart={() => setCurrentPage("timeTravel")}
            />
        );
    }
      
  // Display the welcome page first
  if (currentPage === "welcome") {
    return (
      <Welcome
        onStart={() => setCurrentPage("timeTravel")}
      />
    );
  }

  // Display the time-travel video
  if (currentPage === "timeTravel") {
    return (
      <TimeTravel
        onSkip={() => setCurrentPage("introduction")}
      />
    );
  }

  // display introduction page
  if (currentPage === "introduction") {
    return(
      <Introduction
        onBack={() => setCurrentPage("welcome")}
        onContinue={(visitorName) => {
          setVisitorName(visitorName);
          setCurrentPage("mainMenu");
        }}
      />
    );
  }

   // Display the main menu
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

    // Temporary timeline page
    if (currentPage === "timeline") {
        return (
            <>
                <Navbar
                    activePage="timeline"
                    onNavigate={setCurrentPage}
                />

                <div style={{ padding: "40px", textAlign: "center" }}>
                    <h1>Cleopatra's Timeline</h1>
                    <p>Our historical timeline will be added here.</p>
                </div>
            </>
        );
    }

        // Display the ending page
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

    // Display the chatbot page
  return (
    <Chatbot
      userName={name}
      onBack={() => setCurrentPage("mainMenu")}
    />
  );
}

export default App;