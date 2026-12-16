"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";

/**
 * Snow over the Events page while Revival: Holy Night is the featured event (user, 2026-12-16, after the
 * snowfall on the event's Partiful page): six-armed crystals and soft dots of mixed sizes, the larger ones
 * nearer, faster and slightly out of focus, each drifting side to side as it falls.
 *
 * It is a loop, so it keeps the DESIGN.md rules for one: a visible pause button (WCAG 2.2.2), nothing at
 * all under reduced motion, and it runs only while the event card is on screen, so it never shares the
 * screen with the footer's decode loop. The canvas sits over the page (under the sticky nav, z 50) and
 * never takes a click. Fall speeds are a physical pace in px a second, not UI timing, so they are not
 * motion tokens; the fade in and out uses the tokens (.snow in globals.css).
 */
type Flake = { x: number; y: number; r: number; vy: number; sway: number; ph: number; w: number; rot: number; vr: number; sprite: number; a: number };

const SPRITE = 64;   // px per sprite before scaling

/** One flake drawn once, off screen: white with a cool blue edge so it reads on white and on the poster. */
function makeSprite(kind: "crystal" | "dot", blur: number) {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE;
  const g = c.getContext("2d")!;
  g.translate(SPRITE / 2, SPRITE / 2);
  if (blur && "filter" in g) g.filter = `blur(${blur}px)`;
  g.shadowColor = "rgba(60, 100, 150, 0.45)";
  g.shadowBlur = 3;
  if (kind === "dot") {
    const grd = g.createRadialGradient(0, 0, 0, 0, 0, 14);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.55, "rgba(255,255,255,0.85)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.beginPath(); g.arc(0, 0, 14, 0, Math.PI * 2); g.fill();
    return c;
  }
  g.strokeStyle = "#fff";
  g.lineCap = "round";
  g.lineWidth = 3;
  const R = 26;
  for (let i = 0; i < 6; i++) {
    g.save();
    g.rotate((i * Math.PI) / 3);
    g.beginPath();
    g.moveTo(0, 0); g.lineTo(0, -R);
    for (const [at, len] of [[0.45, 8], [0.72, 6]]) {   // two pairs of branches on each arm
      g.moveTo(0, -R * at); g.lineTo(-len, -R * at - len);
      g.moveTo(0, -R * at); g.lineTo(len, -R * at - len);
    }
    g.stroke();
    g.restore();
  }
  g.fillStyle = "#fff";
  g.beginPath(); g.arc(0, 0, 3.5, 0, Math.PI * 2); g.fill();
  return c;
}

export function Snowfall({ watch }: { watch: RefObject<HTMLElement | null> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  const [allowed, setAllowed] = useState(false);   // false under reduced motion: no snow, no button
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const running = allowed && !paused && inView;
  const runRef = useRef(running);
  runRef.current = running;

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setAllowed(!mq.matches);
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);

  useEffect(() => {
    const el = watch.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [watch]);

  useEffect(() => {
    const cv = canvas.current;
    if (!allowed || !cv) return;
    const ctx = cv.getContext("2d")!;
    const sprites = [makeSprite("crystal", 0), makeSprite("crystal", 1.5), makeSprite("dot", 0), makeSprite("dot", 2)];
    let W = 0, H = 0, dpr = 1, flakes: Flake[] = [];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const spawn = (y?: number): Flake => {
      const depth = Math.random();                       // 0 far, 1 near
      const crystal = Math.random() < 0.55;
      const r = crystal ? 4 + depth * 11 : 1.5 + depth * 4;
      return {
        x: rnd(0, W), y: y ?? rnd(-40, -10), r,
        vy: 18 + depth * 42,                             // px a second
        sway: rnd(8, 26), ph: rnd(0, Math.PI * 2), w: rnd(0.25, 0.6),
        rot: rnd(0, Math.PI * 2), vr: rnd(-0.4, 0.4),
        sprite: (crystal ? 0 : 2) + (depth > 0.8 ? 1 : 0), // the nearest are a little out of focus
        a: 0.55 + depth * 0.45,
      };
    };
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      const n = Math.min(70, Math.round((W * H) / 24000));
      flakes = Array.from({ length: n }, () => spawn(rnd(-20, H)));
    };
    size();
    window.addEventListener("resize", size);

    let raf = 0, last = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (!runRef.current || document.hidden) { last = 0; return; }
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.ph += f.w * dt * Math.PI * 2 * 0.25;
        f.rot += f.vr * dt;
        if (f.y > H + 20) Object.assign(f, spawn());
        const x = f.x + Math.sin(f.ph) * f.sway, s = (f.r * 2) / (SPRITE * 0.85);
        ctx.globalAlpha = f.a;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.translate(x, f.y); ctx.rotate(f.rot); ctx.scale(s, s);
        ctx.drawImage(sprites[f.sprite], -SPRITE / 2, -SPRITE / 2);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, [allowed]);

  if (!mounted || !allowed) return null;
  return (
    <>
      {createPortal(<canvas ref={canvas} className={`snow${running ? " on" : ""}`} aria-hidden />, document.body)}
      <button type="button" className="snow-toggle" onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Let it snow" : "Pause the snow"} aria-pressed={paused}>
        {paused ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M8 5v14l11-7-11-7Z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>
        )}
      </button>
    </>
  );
}
