import type { Station } from "../data/stations";

interface StationCardProps {
  station: Station;
  isPlaying: boolean;
  onClick: () => void;
}

export default function StationCard({
  station,
  isPlaying,
  onClick,
}: StationCardProps) {
  return (
    <div
      className={`station-card ${isPlaying ? "playing" : ""}`}
      onClick={onClick}
      style={{ "--accent-color": station.color } as React.CSSProperties}
    >
      <div className="station-thumbnail">
        <img src={station.thumbnail} alt={station.name} />
        <div className="play-overlay">
          {isPlaying ? (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>
      </div>
      <div className="station-info">
        <h3>{station.name}</h3>
        <p>{station.description}</p>
      </div>
    </div>
  );
}
