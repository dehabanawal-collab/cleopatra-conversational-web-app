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
            
            <h2>The Gates of Ancient Egypt</h2>
            
            <div className="cleopatra-message">
                
                <p>
                    Welcome, <strong>{name.trim() || "Time Traveller"}</strong>
                    </p>

                <p>
                    The sands of time have carried you to Ancient Egypt, 
                    during the reign of Queen Cleopatra.  
                </p>

                <p>
                   You have arrived in a mysterious temple, far from your own time. 
                   The world around you is unfamiliar, 
                   filled with ancient secrets waiting to be discovered.
                </p>

                <p>
                    Are you ready to meet Cleopatra? 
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
                    Let's begin → 
                </button>
            </form>
            
                </section>
            </main>

        );
}

export default Introduction;
