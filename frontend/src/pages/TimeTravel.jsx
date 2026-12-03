
import "./TimeTravel.css";

function TimeTravel({ onSkip }) {
  return (
    <div className="time-travel-page">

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

        // Skip button
        <button
          className="time-travel-skip"
          onClick={onSkip}
        >
          Skip →
        </button>

      </div>

    </div>
  );
}

export default TimeTravel;
