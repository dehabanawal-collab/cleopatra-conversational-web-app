import "../App.css";

// introduction page components

function Introduction({name, onNameChange, onContinue, onBack}) {
    return(
        <main className="introduction">

        // Back botton 
        <button className="back-button" onClick ={onBack}>  
            ← Back
        </button>

        // Page Heading 
        <header className ="introduction-header">
          ⚱ CLEOPATRA ⚱  
          </header>

          // Intro panel
          <section className= "introduction-panel">
            
            <h2>Cleopatra</h2>
            
            <div className="Cleopatra-message">
                
                <p>
                    Hello, <strong>{name.trim() || "traveller"}</strong>
                    </p>

                <p>
                    I am cleopatra, Queen Og egypt 
                    

            
            </section>    </>
          
        
        </main>

    );
    }

