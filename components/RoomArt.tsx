"use client";

import { useRef } from "react";
import { usePlayOnce } from "@/components/usePlayOnce";

/* one drawing in three layers, each with a lighter file for phones */
function Layer({ name }: { name: "line" | "shade" | "paint" }) {
  return (
    <picture>
      <source media="(max-width:760px)" srcSet={`/images/about-room-${name}-m-v1.webp`} />
      {/* eslint-disable-next-line @next/next/no-img-element -- decoration with a see-through ground, already sized for the page */}
      <img className={`room-${name}`} src={`/images/about-room-${name}-v1.webp`} alt="" width={1900} height={1280} loading="lazy" decoding="async" />
    </picture>
  );
}

/**
 * Behind the phone: the Sapien Center, drawn in pencil from the church's own photo (2026-12-31, the user's pick;
 * prototypes/beyond-1231, art/sketch.cjs and art/paint.cjs). The pencil sketch is there first and
 * the real colours fade in under it, once, when it comes into view; then it stays that way, with or without the
 * video. The pencil keeps its full strength over the paint: that is the darker look the user approved (2026-12-31).
 */
export function RoomArt() {
  const ref = useRef<HTMLDivElement>(null);
  const phase = usePlayOnce(ref, 0.35);
  return (
    <div ref={ref} className={`room ${phase}`} aria-hidden="true">
      <Layer name="paint" />
      <Layer name="shade" />
      <Layer name="line" />
    </div>
  );
}
