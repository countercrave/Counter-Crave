"use client";

import { useState } from "react";

/**
 * Lightweight YouTube embed: only a thumbnail + play button render initially.
 * The youtube-nocookie iframe is created on click, so the page carries no
 * YouTube player weight until the reader actually wants the video.
 */
const THUMBNAIL_SIZES = ["maxresdefault", "sddefault", "hqdefault"] as const;

export function VideoFacade({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const [thumbIndex, setThumbIndex] = useState(0);

  // Highest resolution first (maxresdefault is 1280x720); step down only if
  // YouTube has no image at that size, so the facade never shows a broken
  // or blurry-stretched thumbnail.
  const stepDownThumbnail = () =>
    setThumbIndex((index) => Math.min(index + 1, THUMBNAIL_SIZES.length - 1));

  if (playing) {
    return (
      <div className="video-facade video-facade-playing">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="video-facade"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
    >
      {/* Plain img on purpose: one lazy thumbnail, no image optimizer or player scripts. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${videoId}/${THUMBNAIL_SIZES[thumbIndex]}.jpg`}
        alt=""
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        onError={stepDownThumbnail}
        onLoad={(event) => {
          // YouTube serves a 120x90 placeholder when a size does not exist.
          if (event.currentTarget.naturalWidth <= 120) stepDownThumbnail();
        }}
      />
      <span className="video-facade-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="30" height="30" focusable="false">
          <path fill="currentColor" d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
      <span className="video-facade-label">{title}</span>
    </button>
  );
}
