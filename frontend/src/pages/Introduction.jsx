import { useState } from "react";
import "../App.css";

// Stor visitor's name 
function Introduction({onContntinue, onBack}) {

    const [name, setName] = useState("");
    return(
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
                    Hello, <strong>{name.trim() || "traveller"}</strong>
                    </p>

                <p>
                    I am cleopatra, Queen Of egypt. I imagine 
                    you have come to discover my story.  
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
                className="continue-button"
                onClick={() => onContinue(name)}
                >
                    Let's begin → 
                </button>
          
            </section>
        </main>

    );
}

export default Introduction;

