"use client";

import { useEffect, useRef, useState } from "react";
import { usePlayOnce } from "@/components/usePlayOnce";

/* one drawing in two layers, each with a lighter file for phones; AVIF, or WebP for older browsers */
function Layer({ name, webp }: { name: "pencil" | "paint"; webp: string }) {
  const f = `/images/about-room-${name}`;
  return (
    <picture>
      <source media="(max-width:760px)" type="image/avif" srcSet={`${f}-m-v2.avif`} />
      <source type="image/avif" srcSet={`${f}-v2.avif`} />
      <source media="(max-width:760px)" srcSet={`${f}-m-${webp}.webp`} />
      {/* eslint-disable-next-line @next/next/no-img-element -- decoration with a see-through ground, already sized for the page */}
      <img className={`room-${name}`} src={`${f}-${webp}.webp`} alt="" width={1900} height={1280} loading="lazy" decoding="async" />
    </picture>
  );
}

/**
 * Behind the phone: the Sapien Center, drawn in pencil from the church's own photo (2026-12-31, the user's pick;
 * prototypes/beyond-1231, art/sketch.cjs and art/paint.cjs). The pencil sketch is there first and
 * the real colours fade in under it, once, when it comes into view and both files have arrived (on a slow phone the
 * colour used to land after its own fade had finished); then it stays that way, with or without the
 * video. The pencil keeps its full strength over the paint: that is the darker look the user approved (2026-12-31).
 * The pencil's line and shade are one file since v2 (art/for-site-v2.cjs), at the strengths the CSS used to set.
 */
export function RoomArt() {
  const ref = useRef<HTMLDivElement>(null);
  const phase = usePlayOnce(ref, 0.35);
  const [here, setHere] = useState(false);
  useEffect(() => {
    const imgs = [...(ref.current?.querySelectorAll("img") ?? [])];
    const check = () => { if (imgs.every((i) => i.complete)) setHere(true); };   // complete is also true after an error
    check();
    for (const i of imgs) { i.addEventListener("load", check); i.addEventListener("error", check); }
    return () => { for (const i of imgs) { i.removeEventListener("load", check); i.removeEventListener("error", check); } };
  }, []);
  return (
    <div ref={ref} className={`room ${phase && !here ? "armed" : phase}`} aria-hidden="true">
      <Layer name="paint" webp="v1" />
      <Layer name="pencil" webp="v2" />
    </div>
  );
}
