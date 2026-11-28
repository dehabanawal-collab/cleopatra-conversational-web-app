
import { useState } from "react";

{/* import our two pages */}
import Welcome from "./pages/Welcome";
import Introduction from "./pages/Introduction";
import Chatbot from "./pages/Chatbot";


{/* Main application component */}
function App() {

  {/* Controls which screen the user sees */}
  const [currentPage, setCurrentPage] = useState("welcome");

{/* stores the visitor name */}
  const[name, setVisitorName]= useState("");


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
        onBack={() => setCurrentPage("welcome")}
        onContinue={(visitorName) => {
          setVisitorName(visitorName);
          setCurrentPage("chatbot");
        }}
      />
    );
  }

    {/* Temporary screen until we build the main experience */}
  return (
    <Chatbot
      userName={name}
      onBack={() => setCurrentPage("introduction")}
    />
  );
}

export default App;