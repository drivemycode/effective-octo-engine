"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { PortfolioVideo } from "@/lib/youtube";
import { PlayIcon } from "./icons";

function VideoCard({ video, onPlay }: {
  video: PortfolioVideo;
  onPlay: () => void;
}) {
  const descriptionId = useId();
  const [imageFailed, setImageFailed] = useState(false);
  if (imageFailed) return null;

  return (
    <article className="video-card">
      <button
        className="video-preview"
        onClick={onPlay}
        aria-label={`Watch ${video.title}`}
        aria-describedby={descriptionId}
      >
        <img src={video.thumbnail} alt="" width="480" height="360" loading="lazy" onError={() => setImageFailed(true)} />
        <span className="play-indicator"><PlayIcon /></span>
        <span className="video-overlay">
          <span className="video-title">{video.title}</span>
          <span className="video-description" id={descriptionId}>{video.description}</span>
        </span>
      </button>
    </article>
  );
}

function VideoPlayer({ video, onClose }: { video: PortfolioVideo; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="video-dialog"
      aria-labelledby={headingId}
      onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="player-panel">
        <div className="player-heading">
          <span>Now playing</span>
          <button autoFocus onClick={onClose} className="close-button" aria-label="Close video">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
        <div className="player-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="player-details">
          <h2 id={headingId}>{video.title}</h2>
          <p>{video.description}</p>
        </div>
      </div>
    </dialog>
  );
}

export function VideoGallery({ videos }: { videos: PortfolioVideo[] }) {
  const [activeVideo, setActiveVideo] = useState<PortfolioVideo | null>(null);

  if (!videos.length) return null;

  return (
    <>
      <div className="video-grid">
        {videos.map((video, index) => <VideoCard key={`${video.id}-${index}`} video={video} onPlay={() => setActiveVideo(video)} />)}
      </div>
      {activeVideo && <VideoPlayer video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </>
  );
}
