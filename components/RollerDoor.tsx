"use client";

import { useEffect, useRef } from "react";
import { hangDoor } from "@/components/doorDrawing";

/**
 * A sky-blue roller door over the photo it sits on: "Doors open at 10:30", then it goes up by itself,
 * once (2026-12-30, the user's pick; prototypes/artist-1230). Decoration only: the section's text gives
 * the time, so screen readers skip it. No JavaScript, no WebGL2 or reduced motion: just the photo.
 * It is hung only when the photo is about one screen away, so it costs nothing while the page loads.
 */
export function RollerDoor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current, bay = box?.parentElement;
    if (!box || !bay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let clear: (() => void) | null = null;
    const near = new IntersectionObserver((e) => {
      if (!e.at(-1)?.isIntersecting) return;
      near.disconnect();
      clear = hangDoor(box, bay);
    }, { rootMargin: "100% 0px" });
    near.observe(bay);
    return () => { near.disconnect(); clear?.(); };
  }, []);
  return <div ref={ref} className="rd" aria-hidden="true" hidden />;
}
