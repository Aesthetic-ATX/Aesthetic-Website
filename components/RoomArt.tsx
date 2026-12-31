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
 * prototypes/beyond-1231, art/sketch.cjs and art/paint.cjs). It draws itself outwards from the phone once. When the
 * video starts it goes back to its outline, is shaded again as John talks, and is painted in its real colours when
 * he says "God is an artist". The paint is only fetched once someone presses play.
 */
export function RoomArt({ begun, shaded, said }: { begun: boolean; shaded: boolean; said: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const phase = usePlayOnce(ref, 0.35);
  const cls = ["room", phase, begun && !shaded && "bare", said && "painted"].filter(Boolean).join(" ");
  return (
    <div ref={ref} className={cls} aria-hidden="true">
      {begun && <Layer name="paint" />}
      <Layer name="shade" />
      <Layer name="line" />
    </div>
  );
}
