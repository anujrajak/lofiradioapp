import { useEffect, useRef } from "react";
import type { Station } from "../data/stations";

interface PlayerProps {
  station: Station | null;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}

export default function Player({ station, isPlaying }: PlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!station || !iframeRef.current) return;

    // YouTube iframe API would be needed for full control
    // For now, we'll use autoplay parameter
  }, [station]);

  if (!station) {
    return (
      <div className="player-container empty">
        <div className="empty-state">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
          <p>Select a station to start listening</p>
        </div>
      </div>
    );
  }

  return (
    <div className="player-container">
      <div className="player-header">
        <div className="now-playing">
          <div className="now-playing-artwork">
            <img src={station.thumbnail} alt={station.name} />
          </div>
          <div className="now-playing-info">
            <h2>{station.name}</h2>
            <p>{station.description}</p>
          </div>
        </div>
      </div>
      <div className="player-embed">
        <iframe
          ref={iframeRef}
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${station.youtubeId}?autoplay=${
            isPlaying ? 1 : 0
          }&loop=1&playlist=${station.youtubeId}`}
          title={station.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ border: "none", borderRadius: "12px" }}
        />
      </div>
    </div>
  );
}
