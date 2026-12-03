
import "./Ending.css";

// Final page after returning from Ancient Egypt
function Ending({ userName, onRestart }) {

    return (
        <div className="ending-page">

            <div className="ending-content">

                <p className="ending-subtitle">
                    YOUR JOURNEY THROUGH TIME IS COMPLETE
                </p>

                <h1>Welcome Back, {userName || "Time Traveller"}!</h1>

                <div className="ending-decoration">
                    ✦
                </div>

                <p className="ending-message">
                    You have travelled through history, explored
                    Ancient Egypt and met Cleopatra herself.
                </p>

                <p className="ending-message">
                    Although your journey has ended, the story
                    of Cleopatra and her legacy will live forever.
                </p>

                <h2>Thank you for travelling through time!</h2>

                <button
                    className="ending-button"
                    onClick={onRestart}
                >
                    Begin a New Adventure →
                </button>

            </div>

        </div>
    );
}

export default Ending;
