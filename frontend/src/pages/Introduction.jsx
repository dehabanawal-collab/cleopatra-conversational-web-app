import { useState } from "react";
import "../App.css";

// Stor visitor's name 
function Introduction({onContinue, onBack}) {

    const [name, setName] = useState("");

    // Handle clicking the button or pressing Enter
    function handleContinue(event) {
        event.preventDefault();

        onContinue(name.trim());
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
            
            <h2>Cleopatra</h2>
            
            <div className="cleopatra-message">
                
                <p>
                    Welcome, <strong>{name.trim() || "Time Traveller"}</strong>
                    </p>

                <p>
                    I am cleopatra, Queen Of egypt. I imagine 
                    you have travelled through time and arrived in my Kingdom.  
                </p>

                <p>
                    Come closer, and allow me to tell you about my kingdom,
                    my ambitions and the people who shaped my destiny.
                </p>

                <p>
                    Are you ready to discover my story? 
                </p>
            </div>

            {/* User enter their name */}
            <form onSubmit={handleContinue}>
                <input 
                    className="name-input"
                    type="text"
                    placeholder="Enter your name...."
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={20}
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

