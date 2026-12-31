"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { RoomArt } from "@/components/RoomArt";
import { phoneBack, phoneFront, phoneIcons } from "@/components/iphoneArt";

const SAID = 26;      // seconds in, when John says "God is an artist": the headline turns green
const SHADE = 6.1;    // the first long scene: the room behind the phone gets its shading back
const REST = 2000;    // the controls step aside this long after the last touch or mouse move
const LENGTH = 35.5;  // seconds, until the file says so itself

/**
 * "Come as you are", the church's intro video, full screen in a black iPhone 18 Pro Max (2026-12-30, the
 * user's pick; prototypes/artist-1230). Nothing plays by itself and the 9.7 MB file is not touched until
 * someone presses play. Captions are part of the picture. It stops when you scroll away.
 * The phone shows the visitor's own time, like the one in their hand (10:30 without JavaScript).
 */
export function PhoneVideo() {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const rest = useRef(0);
  const [begun, setBegun] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [idle, setIdle] = useState(false);
  const [said, setSaid] = useState(false);
  const [shaded, setShaded] = useState(false);
  const [time, setTime] = useState("10:30");

  const wake = useCallback(() => {
    setIdle(false);
    clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setIdle(true), REST);
  }, []);
  const play = () => { setBegun(true); video.current?.play().catch(() => {}); };
  const press = () => { const v = video.current; if (v) { if (v.paused || v.ended) play(); else v.pause(); } };

  // the round play button goes once it is pressed, so the keyboard moves on to the controls
  useEffect(() => { if (begun) toggle.current?.focus({ preventScroll: true }); }, [begun]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => { if (!e.at(-1)?.isIntersecting) video.current?.pause(); });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(rest.current); };
  }, []);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit" });
    let next = 0;
    const tick = () => {
      clearTimeout(next);
      const d = new Date();
      // no AM or PM, as on a real one
      setTime(fmt.formatToParts(d).filter((x) => x.type !== "dayPeriod").map((x) => x.value).join("").trim());
      next = window.setTimeout(tick, 60_050 - (d.getTime() % 60_000));
    };
    const back = () => { if (!document.hidden) tick(); };
    tick();
    document.addEventListener("visibilitychange", back);
    return () => { clearTimeout(next); document.removeEventListener("visibilitychange", back); };
  }, []);

  const place = () => {
    const v = video.current, b = bar.current;
    if (!v || !b) return;
    b.value = String(v.currentTime);
    b.style.setProperty("--pos", `${(v.currentTime / (v.duration || LENGTH)) * 100}%`);
    b.setAttribute("aria-valuetext", `${Math.round(v.currentTime)} seconds`);
    setSaid(v.currentTime >= SAID);
    setShaded(v.currentTime >= SHADE);
  };
  const sync = () => { const v = video.current; if (v) setPlaying(!v.paused && !v.ended); };

  const cls = ["gs-s", begun && "begun", playing && "playing", muted && "muted", idle && "idle", said && "said"].filter(Boolean).join(" ");
  return (
    <div className="ph" role="group" aria-label="Video: Come as you are">
      <RoomArt begun={begun} shaded={shaded} said={said} />
      <div className="ip-art" dangerouslySetInnerHTML={{ __html: phoneBack }} />
      <div ref={box} className={cls} onPointerMove={wake} onPointerDown={wake} onKeyDown={wake}>
        {/* The cover sits behind the video and loads only as you scroll near it; a poster would load with the page. */}
        <Image src="/images/come-as-you-are-poster-v1.jpg" alt="" fill sizes="300px" />
        {/* Source: Come as You are (Intro Video), the user's file, reframed 2026-12-30 (prototypes/artist-1230/src/cut-video.sh). */}
        <video
          ref={video} width={690} height={1500} playsInline preload="none"
          aria-label="Pastor John introduces Aesthetic around Austin. The captions are part of the picture."
          onClick={press} onPlay={() => { sync(); wake(); }} onPause={sync} onEnded={sync} onSeeked={() => { sync(); place(); }}
          onTimeUpdate={place} onLoadedMetadata={(e) => { if (bar.current) bar.current.max = String(e.currentTarget.duration); }}
          onError={() => { setPlaying(false); setBegun(false); }}
          src="/images/come-as-you-are-v1.mp4"
        />
        <div className="gs-st" aria-hidden="true">
          <span>{time}</span>
          <span className="gs-ic" dangerouslySetInnerHTML={{ __html: phoneIcons }} />
        </div>
        <button type="button" className="gs-play" aria-label="Come as you are, play video" onClick={play}>
          <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M0 0 16 9 0 18Z" fill="currentColor" /></svg>
        </button>
        <div className="gs-x">
          <button ref={toggle} type="button" aria-label={playing ? "Pause" : "Play"} onClick={press}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M3 1H7V17H3ZM11 1H15V17H11Z" : "M3 1 17 9 3 17Z"} />
            </svg>
          </button>
          <input
            ref={bar} type="range" min={0} max={LENGTH} step={0.1} defaultValue={0} aria-label="Place in the video"
            onChange={(e) => { if (video.current) video.current.currentTime = Number(e.target.value); wake(); }}
          />
          <button
            type="button" aria-pressed={muted} aria-label="Mute"
            onClick={() => { const v = video.current; if (v) { v.muted = !v.muted; setMuted(v.muted); } }}
          >
            <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M1 6H5L10 2V16L5 12H1Z" fill="currentColor" strokeLinejoin="round" />
              <path d={muted ? "M13.500 6 19 12M19 6 13.500 12" : "M13.500 5.500Q16 9 13.500 12.500M16.500 3Q20.500 9 16.500 15"} />
            </svg>
          </button>
        </div>
      </div>
      <div className="ip-art" dangerouslySetInnerHTML={{ __html: phoneFront }} />
    </div>
  );
}
