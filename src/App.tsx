import { useState } from "react";
import {
  FaPlay,
  FaPause,
  FaRandom,
  FaVolumeUp,
  FaVolumeDown,
  FaVolumeMute,
  FaStepForward,
  FaStepBackward,
  FaBars,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowLeft,
} from "react-icons/fa";
import { allStations, stationsByMood, moods } from "./data/stations";
import type { Station, Mood } from "./data/stations";
import BackgroundVideo from "./components/BackgroundVideo";

function App() {
  // Start with Lofi Girl station playing by default
  const lofiGirlStation =
    allStations.find((s) => s.id === "lofi-girl-main") || allStations[0];
  const [currentStation, setCurrentStation] = useState<Station | null>(
    lofiGirlStation
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(100);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  const handleShuffle = () => {
    const randomIndex = Math.floor(Math.random() * allStations.length);
    const randomStation = allStations[randomIndex];
    setCurrentStation(randomStation);
    setIsPlaying(true);
  };

  const handleNext = () => {
    if (!currentStation) return;
    const currentIndex = allStations.findIndex(
      (s) => s.id === currentStation.id
    );
    const nextIndex = (currentIndex + 1) % allStations.length;
    setCurrentStation(allStations[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrevious = () => {
    if (!currentStation) return;
    const currentIndex = allStations.findIndex(
      (s) => s.id === currentStation.id
    );
    const prevIndex =
      currentIndex === 0 ? allStations.length - 1 : currentIndex - 1;
    setCurrentStation(allStations[prevIndex]);
    setIsPlaying(true);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
  };

  const getVolumeIcon = () => {
    if (volume === 0) return <FaVolumeMute size={16} />;
    if (volume < 50) return <FaVolumeDown size={16} />;
    return <FaVolumeUp size={16} />;
  };

  const handleStationClick = (station: Station) => {
    if (currentStation?.id === station.id) {
      // Toggle play/pause for current station
      setIsPlaying(!isPlaying);
    } else {
      // Switch to new station
      setCurrentStation(station);
      setIsPlaying(true);
    }
  };

  return (
    <div className="app">
      <BackgroundVideo
        station={currentStation}
        isPlaying={isPlaying}
        volume={volume}
      />

      <header className="app-header">
        <div className="app-header-content">
          <h1 className="brand-name">lofiradio</h1>
          <button
            className="menu-icon-button"
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
          >
            <FaBars size={18} />
          </button>
        </div>
      </header>

      {/* Side Drawer */}
      <div className={`side-drawer ${isDrawerOpen ? "open" : ""}`}>
        <div
          className="drawer-overlay"
          onClick={() => {
            setIsDrawerOpen(false);
            setSelectedMood(null);
          }}
        />
        <div className="drawer-content">
          <div className="drawer-header">
            <button
              className="drawer-close-button"
              onClick={() => {
                setIsDrawerOpen(false);
                setSelectedMood(null);
              }}
            >
              ×
            </button>
            <div className="drawer-header-content">
              <h2 className="drawer-title">lofiradioapp</h2>
              <div className="drawer-social-icons">
                <a
                  href="https://github.com/anujrajak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-social-icon"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/anuj-rajak/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-social-icon"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href="mailto:anujrajak@example.com"
                  className="drawer-social-icon"
                  aria-label="Email"
                >
                  <FaEnvelope size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="drawer-stations">
            {selectedMood === null ? (
              // Show moods
              <>
                {moods.map((mood) => {
                  const moodStations = stationsByMood[mood];
                  const backgroundThumbnail = moodStations[0]?.thumbnail || "";
                  return (
                    <button
                      key={mood}
                      className="drawer-mood-button"
                      onClick={() => setSelectedMood(mood)}
                      style={
                        {
                          backgroundImage: `url(${backgroundThumbnail})`,
                        } as React.CSSProperties
                      }
                    >
                      <div className="drawer-mood-overlay" />
                      <div className="drawer-mood-content">
                        <h3 className="drawer-mood-name">{mood}</h3>
                        <p className="drawer-mood-count">
                          {moodStations.length} station
                          {moodStations.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                      <span className="drawer-mood-arrow">→</span>
                    </button>
                  );
                })}
              </>
            ) : (
              // Show stations for selected mood
              <>
                <button
                  className="drawer-back-button"
                  onClick={() => setSelectedMood(null)}
                >
                  <FaArrowLeft size={16} />
                  <span>Back to Moods</span>
                </button>
                {stationsByMood[selectedMood].map((station) => (
                  <button
                    key={station.id}
                    className={`drawer-station-button ${
                      currentStation?.id === station.id && isPlaying
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      handleStationClick(station);
                      setIsDrawerOpen(false);
                      setSelectedMood(null);
                    }}
                    style={
                      { "--accent-color": station.color } as React.CSSProperties
                    }
                  >
                    <div className="drawer-station-artwork">
                      <img src={station.thumbnail} alt={station.name} />
                    </div>
                    <div className="drawer-station-info">
                      <h3 className="drawer-station-name">{station.name}</h3>
                      <p className="drawer-station-description">
                        {station.description}
                      </p>
                    </div>
                    {currentStation?.id === station.id && isPlaying && (
                      <span className="drawer-playing-indicator">●</span>
                    )}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {currentStation && (
        <div className="bottom-card">
          <div className="bottom-card-content">
            <div className="bottom-card-artwork">
              <img src={currentStation.thumbnail} alt={currentStation.name} />
            </div>
            <div className="bottom-card-info">
              <h2 className="bottom-card-title">{currentStation.name}</h2>
              <p className="bottom-card-description">
                {currentStation.description}
              </p>
            </div>
            <button
              className="control-button shuffle-button"
              onClick={handleShuffle}
            >
              <FaRandom size={16} />
            </button>
            <button
              className="control-button previous-button"
              onClick={handlePrevious}
            >
              <FaStepBackward size={16} />
            </button>
            <button
              className="play-pause-button"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
            </button>
            <button className="control-button next-button" onClick={handleNext}>
              <FaStepForward size={16} />
            </button>
            <div className="volume-control">
              <button
                className="control-button volume-button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowVolumeSlider(!showVolumeSlider);
                }}
                type="button"
              >
                {getVolumeIcon()}
              </button>
              {showVolumeSlider && (
                <div
                  className="volume-slider-container"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    className="volume-slider"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
