
import { useState } from "react";
import Welcome from "./pages/Welcome";

// Main application component
function App() {

  // Controls which screen the user sees
  const [currentPage, setCurrentPage] = useState("welcome");

  // Display the welcome screen first
  if (currentPage === "welcome") {
    return (
      <Welcome
        onStart={() => setCurrentPage("introduction")}
      />
    );
  }

  // Temporary screen until we build the introduction page
  return (
    <main style={{ padding: "50px", textAlign: "center" }}>
      <h1>Meet Cleopatra</h1>
      <p>Your journey into ancient Egypt begins here.</p>
      <button onClick={() => setCurrentPage("welcome")}>
        Back to Welcome
      </button>
    </main>
  );
}

export default App;