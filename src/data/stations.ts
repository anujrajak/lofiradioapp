export type Station = {
  id: string;
  name: string;
  description: string;
  youtubeId: string;
  thumbnail: string;
  color: string;
};

export type Mood = "night" | "rain" | "study" | "sleep" | "chill";

export type StationsByMood = {
  [key in Mood]: Station[];
};

export const stationsByMood: StationsByMood = {
  night: [
    {
      id: "lofi-girl-main",
      name: "Lofi Girl",
      description: "lofi hip hop radio beats to relax",
      youtubeId: "jfKfPfyJRdk",
      thumbnail: "https://img.youtube.com/vi/jfKfPfyJRdk/maxresdefault.jpg",
      color: "#1e40af",
    },
    {
      id: "night-chill-1",
      name: "Late Night Lofi",
      description: "smooth lofi for late nights",
      youtubeId: "28KRPhVzCus",
      thumbnail: "https://img.youtube.com/vi/28KRPhVzCus/maxresdefault.jpg",
      color: "#374151",
    },
    {
      id: "night-chill-2",
      name: "Midnight Chill Beats",
      description: "mellow lofi night vibes",
      youtubeId: "yf5NOyy1SXU",
      thumbnail: "https://img.youtube.com/vi/yf5NOyy1SXU/maxresdefault.jpg",
      color: "#283046",
    },
  ],
  rain: [
    {
      id: "rain-lofi-1",
      name: "Rain Lofi Radio",
      description: "lofi beats with rain ambience",
      youtubeId: "5yx6BWlEVcY",
      thumbnail: "https://img.youtube.com/vi/5yx6BWlEVcY/maxresdefault.jpg",
      color: "#0f4c75",
    },
    {
      id: "rain-study",
      name: "Rainy Study Lofi",
      description: "focus beats with rain sounds",
      youtubeId: "2QWVZkuTU4s",
      thumbnail: "https://img.youtube.com/vi/2QWVZkuTU4s/maxresdefault.jpg",
      color: "#3a4750",
    },
  ],
  study: [
    {
      id: "study-lofi-1",
      name: "Focus Lofi Beats",
      description: "lofi beats for studying",
      youtubeId: "4xDzrJKXOOY",
      thumbnail: "https://img.youtube.com/vi/4xDzrJKXOOY/maxresdefault.jpg",
      color: "#2563eb",
    },
    {
      id: "study-lofi-2",
      name: "Study Chill Radio",
      description: "lofi music for concentration",
      youtubeId: "R4jvhTed_gM",
      thumbnail: "https://img.youtube.com/vi/R4jvhTed_gM/maxresdefault.jpg",
      color: "#0e4b6b",
    },
    {
      id: "study-lofi-3",
      name: "Evening Study Beats",
      description: "productive evening lofi",
      youtubeId: "vYIYIVmOo3Q",
      thumbnail: "https://img.youtube.com/vi/vYIYIVmOo3Q/maxresdefault.jpg",
      color: "#1d3557",
    },
    {
      id: "college-music",
      name: "College Music",
      description: "lofi & chill beats for studying",
      youtubeId: "7NOSDKb0HlU",
      thumbnail: "https://img.youtube.com/vi/7NOSDKb0HlU/maxresdefault.jpg",
      color: "#2563eb",
    },
  ],
  sleep: [
    {
      id: "sleep-lofi-1",
      name: "Sleep Ambient Lofi",
      description: "ambient lofi for sleep",
      youtubeId: "xORCbIptqcc",
      thumbnail: "https://img.youtube.com/vi/xORCbIptqcc/maxresdefault.jpg",
      color: "#4b5563",
    },
    {
      id: "sleep-lofi-2",
      name: "Deep Sleep Lofi",
      description: "calm beats for deep sleep",
      youtubeId: "eHWSxR7ORxQ",
      thumbnail: "https://img.youtube.com/vi/eHWSxR7ORxQ/maxresdefault.jpg",
      color: "#2b2d42",
    },
    {
      id: "sleep-lofi-3",
      name: "Slow Lofi Sleep",
      description: "slow and soothing lofi",
      youtubeId: "A8jDx9TLMQc",
      thumbnail: "https://img.youtube.com/vi/A8jDx9TLMQc/maxresdefault.jpg",
      color: "#1a1f36",
    },
  ],
  chill: [
    {
      id: "chill-lofi-1",
      name: "Chill Lofi Radio",
      description: "laid back chill lofi vibes",
      youtubeId: "PRgS7hBgR1k",
      thumbnail: "https://img.youtube.com/vi/PRgS7hBgR1k/maxresdefault.jpg",
      color: "#6b7280",
    },
    {
      id: "chill-lofi-2",
      name: "Smooth Chill Lofi",
      description: "smooth chill beats",
      youtubeId: "S1jNRrtYHGk",
      thumbnail: "https://img.youtube.com/vi/S1jNRrtYHGk/maxresdefault.jpg",
      color: "#475569",
    },
    {
      id: "chill-lofi-3",
      name: "Soft Chill Lofi",
      description: "easy listening lofi",
      youtubeId: "S_MOd40zlYU",
      thumbnail: "https://img.youtube.com/vi/S_MOd40zlYU/maxresdefault.jpg",
      color: "#9ca3af",
    },
  ],
};

// Flatten all stations for easy access
export const allStations: Station[] = Object.values(stationsByMood).flat();

// Get all moods
export const moods: Mood[] = Object.keys(stationsByMood) as Mood[];
