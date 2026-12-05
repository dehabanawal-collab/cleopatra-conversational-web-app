
import "./TimeTravel.css";

function TimeTravel({ onSkip }) {
  return (
    <div className="time-travel-page">

      <div className="time-travel-content">

        {/* Journey title */}
        <div className="time-travel-heading">
          <p>𓋹 YOUR JOURNEY THROUGH TIME 𓋹</p>
          <h1>A Journey to Ancient Egypt</h1>
          <span>Prepare to travel back over 2,000 years...</span>
        </div>

        <div className="time-travel-frame">

          <video
            className="time-travel-video"
            autoPlay
            muted
            playsInline
            onEnded={onSkip}
          >
            <source
              src="/videos/TravelThrough.mp4"
              type="video/mp4"
            />
            Your browser does not support this video.
          </video>

          {/* Skip button */}
          <button
            className="time-travel-skip"
            onClick={onSkip}
          >
            Skip →
          </button>

        </div>
      </div>
    </div>
  );
}

export default TimeTravel;
