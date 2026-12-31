"use client";

import { useEffect, useRef, useState } from "react";

type State = "ready" | "holding" | "auto" | "paused" | "end";

/**
 * The guided prayer at the end of a devotional (user's pick, 2026-12-30). Hold the circle and the words light up at a
 * praying pace, about 150 words a minute with a breath at each comma and full stop; let go to pause. A short tap, or
 * Enter, keeps it going by itself. The whole prayer is readable from the start, so nothing depends on holding.
 */
export function PrayAlong({ prayer, today, next, onAmen, onDone }: {
  prayer: string; today: string; next?: string; onAmen: () => void; onDone: () => void;
}) {
  const words = prayer.split(" ");
  const [state, setState] = useState<State>("ready");
  const [lit, setLit] = useState(0);
  const box = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const elapsed = useRef(0);
  const press = useRef({ at: 0, was: "ready" as State });
  const amen = useRef(onAmen);
  useEffect(() => { amen.current = onAmen; });
  const running = state === "holding" || state === "auto";

  useEffect(() => {
    if (!running) return;
    const at: number[] = [];
    let total = 0;
    for (const w of prayer.split(" ")) { at.push(total); total += 330 + (/\.$/.test(w) ? 650 : /,$/.test(w) ? 260 : 0); }
    let raf = 0, last = performance.now();
    const step = (now: number) => {
      elapsed.current += Math.max(0, Math.min(60, now - last)); last = now;
      const t = elapsed.current;
      setLit(at.filter((a) => a <= t).length);
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - Math.min(1, t / total));
      if (t >= total) { setState("end"); amen.current(); return; }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [running, prayer]);

  /* The whole prayer and the circle share one screen: a long prayer steps its type down, never under 19px. */
  useEffect(() => {
    const fit = () => {
      const b = box.current, p = text.current;
      if (!b || !p) return;
      p.style.fontSize = "";
      const room = parseFloat(getComputedStyle(b).minHeight);
      let f = parseFloat(getComputedStyle(p).fontSize);
      while (b.offsetHeight > room + 1 && f > 19) p.style.fontSize = `${f -= .5}px`;
    };
    let w = innerWidth;   // width only: the phone's address bar sliding away must not resize the words
    const turned = () => { if (innerWidth !== w) { w = innerWidth; fit(); } };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", turned);
    return () => removeEventListener("resize", turned);
  }, []);

  const label = { ready: <>Hold<br />to pray</>, holding: "Praying", auto: "Pause", paused: <>Keep<br />going</>, end: "Amen" }[state];
  return (
    <section className="dt-pray" ref={box} aria-label="Prayer">
      <p className="dt-words" ref={text}>
        {words.map((w, i) => <span key={i} className={i < lit ? "lit" : undefined}>{w} </span>)}
      </p>
      <button className="dt-hold" data-down={state === "holding"}
        onPointerDown={(e) => {
          if (e.button) return;
          press.current = { at: e.timeStamp, was: state };
          if (state === "end") return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setState(state === "auto" ? "paused" : "holding");
        }}
        onPointerUp={(e) => {
          if (press.current.was === "end") return onDone();
          if (state === "holding") setState(e.timeStamp - press.current.at < 250 ? "auto" : "paused");
        }}
        onPointerCancel={() => { if (state === "holding") setState("paused"); }}
        onContextMenu={(e) => e.preventDefault()}
        onClick={(e) => {
          if (e.detail) return;   // a finger or mouse is handled above; this is Enter, Space or a screen reader
          if (state === "end") onDone(); else setState(running ? "paused" : "auto");
        }}>
        <svg viewBox="0 0 146 146" aria-hidden><circle cx="73" cy="73" r="70" /><circle ref={ring} cx="73" cy="73" r="70" pathLength={1} /></svg>
        <span>{label}</span>
      </button>
      <p className="dt-how" role="status">
        {state !== "end" ? <>Hold and pray along. Let go to pause.<br />Or tap once and it keeps going.</>
          : next ? `That’s ${today}. Tap Amen for ${next}.` : "That’s the week. See you at 11am."}
      </p>
    </section>
  );
}
