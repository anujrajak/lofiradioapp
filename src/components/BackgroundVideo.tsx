import { useEffect, useRef } from "react";
import type { Station } from "../data/stations";

interface BackgroundVideoProps {
  station: Station | null;
  isPlaying: boolean;
  volume: number;
}

export default function BackgroundVideo({
  station,
  isPlaying,
  volume,
}: BackgroundVideoProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Default to Lofi Girl if no station is selected
  const videoId = station?.youtubeId || "jfKfPfyJRdk";

  useEffect(() => {
    if (iframeRef.current) {
      // Only update iframe src when station changes, not volume or play state
      // Volume and play state are controlled via postMessage
      const muteParam = volume === 0 ? 1 : 0;
      const newSrc = `https://www.youtube.com/embed/${videoId}?autoplay=0&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&showinfo=0&mute=${muteParam}&playsinline=1&enablejsapi=1&iv_load_policy=3&cc_load_policy=0&fs=0&disablekb=1`;
      iframeRef.current.src = newSrc;

      // After iframe loads, set the volume and play state
      const iframe = iframeRef.current;
      const currentVolume = volume;
      const currentIsPlaying = isPlaying;

      const handleLoad = () => {
        // Wait a bit for the iframe to be ready
        setTimeout(() => {
          const iframeWindow = iframe.contentWindow;
          if (iframeWindow) {
            // Set volume first using the current volume value
            const volumeValue = Math.round(currentVolume);
            if (volumeValue === 0) {
              iframeWindow.postMessage(
                JSON.stringify({
                  event: "command",
                  func: "mute",
                  args: [],
                }),
                "*"
              );
            } else {
              iframeWindow.postMessage(
                JSON.stringify({
                  event: "command",
                  func: "unMute",
                  args: [],
                }),
                "*"
              );
              iframeWindow.postMessage(
                JSON.stringify({
                  event: "command",
                  func: "setVolume",
                  args: [volumeValue],
                }),
                "*"
              );
            }

            // Then set play state using the current play state
            // Wait longer to ensure video is loaded
            setTimeout(() => {
              if (currentIsPlaying) {
                iframeWindow.postMessage(
                  JSON.stringify({
                    event: "command",
                    func: "playVideo",
                    args: [],
                  }),
                  "*"
                );
              } else {
                iframeWindow.postMessage(
                  JSON.stringify({
                    event: "command",
                    func: "pauseVideo",
                    args: [],
                  }),
                  "*"
                );
              }
            }, 800);
          }
        }, 500);
      };

      iframe.addEventListener("load", handleLoad);
      return () => {
        iframe.removeEventListener("load", handleLoad);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]); // Only reload when videoId changes, but use current volume/isPlaying

  // Use YouTube IFrame API to control play/pause without reloading
  useEffect(() => {
    if (!iframeRef.current) return;

    const iframe = iframeRef.current;
    const iframeWindow = iframe.contentWindow;

    if (iframeWindow) {
      // Longer delay to ensure iframe is ready and YouTube API is loaded
      const timer = setTimeout(() => {
        // Send command multiple times to ensure it's received
        const sendCommand = (func: string) => {
          iframeWindow.postMessage(
            JSON.stringify({
              event: "command",
              func: func,
              args: [],
            }),
            "*"
          );
          // Send again after a short delay as backup
          setTimeout(() => {
            iframeWindow.postMessage(
              JSON.stringify({
                event: "command",
                func: func,
                args: [],
              }),
              "*"
            );
          }, 200);
        };

        if (isPlaying) {
          // Play the video
          sendCommand("playVideo");
        } else {
          // Pause the video - send multiple times to ensure it pauses
          sendCommand("pauseVideo");
        }
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isPlaying]);

  // Use YouTube IFrame API to control volume without reloading
  // This runs when volume changes on the same video
  useEffect(() => {
    if (!iframeRef.current) return;

    const iframe = iframeRef.current;
    const iframeWindow = iframe.contentWindow;

    // Use postMessage to control volume without reloading the iframe
    if (iframeWindow) {
      // Small delay to ensure iframe is ready
      const timer = setTimeout(() => {
        const volumeValue = Math.round(volume);

        if (volumeValue === 0) {
          // Mute the video
          iframeWindow.postMessage(
            JSON.stringify({
              event: "command",
              func: "mute",
              args: [],
            }),
            "*"
          );
        } else {
          // Unmute and set volume
          iframeWindow.postMessage(
            JSON.stringify({
              event: "command",
              func: "unMute",
              args: [],
            }),
            "*"
          );

          // Set volume (0-100)
          iframeWindow.postMessage(
            JSON.stringify({
              event: "command",
              func: "setVolume",
              args: [volumeValue],
            }),
            "*"
          );
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [volume]);

  return (
    <div className="background-video-container">
      <div
        className={`background-video-overlay ${isPlaying ? "playing" : ""}`}
      />
      <iframe
        ref={iframeRef}
        className="background-video"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=0&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&showinfo=0&mute=${
          volume === 0 ? 1 : 0
        }&playsinline=1&enablejsapi=1&iv_load_policy=3&cc_load_policy=0&fs=0&disablekb=1`}
        title="Background Video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen={false}
        style={{
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
