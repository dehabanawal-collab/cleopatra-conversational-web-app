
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
        onContinue={() => setCurrentPage("chatbot")}
      />
    );
  }

    {/* Temporary screen until we build the main experience */}
  return (
    <Chatbot
      name={visitorName}
      onBack={() => setCurrentPage("introduction")}
    />
  );
}

export default App;