"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero's motion (2026-12-14, the user's own 3-second cut, ~/Downloads/Aesthetic_motion_prototype.mp4):
 * the stage plate without lettering, COME AS YOU ARE rises in line by line, then the wordmark.
 * Its last frame is the hero photo, so it simply stops there over the still.
 * Wider screens only (the cut is 16:9; phones keep the 4:5 still), once per visit (session),
 * never with reduced motion. The server renders nothing: the still is the page until the video
 * is actually playing, so a blocked autoplay (Low Power Mode) never shows the bare plate.
 */
const KEY = "heroPlayed";

export function HeroVideo() {
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 601px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (wide && !calm && !seen) setOn(true);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!on || !v) return;
    v.play().catch(() => setOn(false));
  }, [on]);

  if (!on) return null;
  return (
    <video
      ref={ref}
      className="hero-vid"
      data-playing={playing}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => {
        setPlaying(true);
        try { sessionStorage.setItem(KEY, "1"); } catch {}
      }}
      onError={() => setOn(false)}
    >
      <source src="/images/hero-motion-v1.mp4" type="video/mp4" />
    </video>
  );
}
