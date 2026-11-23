
import { useState } from "react";

{/* import our two pages */}
import Welcome from "./pages/Welcome";
import Introduction from "./pages/Introduction";


{/* Main application component */}
function App() {

  {/* Controls which screen the user sees */}
  const [currentPage, setCurrentPage] = useState("welcome");

{/* stores the visitor name */}
  const[visitorName, setVisitorName]= useState("");


  {/* Display the welcome page first */}
  if (currentPage === "welcome") {
    return (
      <Welcome
        onStart={() => setCurrentPage("introduction")}
      />
    );
  }

  {/* display the museum introduction page */}
  if (currentPage === "introduction") {
    return(
      <Introduction
        name ={visitorName}
        OnNameChange={setVisitorName}
        onBack={() => setCurrentPage("welcome")}
        onContinue={() => setCurrentPage("experience")}
      />
    );
  }

    {/* Temporary screen until we build the main experience */}
  return (
    <main style={{ padding: "50px", textAlign: "center" }}>
      <h1>Welcome, {visitorName}!</h1>
        <p>Your journey into ancient Egypt begins here.</p>
    </main>
  );
}


export default App;