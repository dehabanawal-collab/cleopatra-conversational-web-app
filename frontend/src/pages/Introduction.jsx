import { useState } from "react";
import "../App.css";

// Stor visitor's name 
function Introduction({onContinue, onBack}) {

    const [name, setName] = useState("");

    // Handle clicking the button or pressing Enter
    function handleContinue(event) {
        event.preventDefault();

        const visitorName = name.trim();
        if (visitorName=="") {
            return;
        }

        onContinue(visitorName);
    }

    return (
        <main className="introduction-page">

        {/* Back button */}
        <button className="back-button" onClick ={onBack}>  
            ← Back
        </button>

        {/* Page Heading */}
        <header className ="introduction-header">
          ⚱ CLEOPATRA ⚱  
          </header>

          {/* Intro panel */}
          <section className= "introduction-panel">
            
            <h2>Step Into History</h2>
            
            <div className="cleopatra-message">
                
                <p>
                    Welcome, <strong>{name.trim() || "Time Traveller"}</strong>
                </p>

                <p>
                    The sands of time have brought you to my kingdom,
                    Ancient Egypt, during my reign as Queen.
                </p>

                <p>
                    You are no longer just a visitor from another time.
                    You are about to become part of my story..  
                </p>

                <p>
                    Explore my world, uncover the secrets of my reign,
                    discover the people who shaped my life and learn
                    about the history of my kingdom.
                </p>

                <p>
                    But first, tell me... what shall I call you? 
                </p>
            </div>

            {/* User enter their name */}
            <form onSubmit={handleContinue}>
                <input 
                    className="name-input"
                    type="text"
                    placeholder="Enter your name time traveller...."
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={20}
                    // make the name required
                    required
                />

                {/* The continue button to move to the next page */}
                <button 
                    type="submit" 
                    className="continue-button"
                >
                    Enter My Kingdom →
                </button>
            </form>
            
                </section>
            </main>

        );
}

export default Introduction;
