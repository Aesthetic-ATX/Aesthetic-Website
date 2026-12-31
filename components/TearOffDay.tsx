"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PrayAlong } from "@/components/PrayAlong";
import { T } from "@/components/motion";

export type TearDay = { n: number; href: string; theme: string; weekday: string; when: string; short: string; date: number };

const PRAYED = "aesthetic-fasting-2027";   // which days this phone has prayed; it never leaves the phone
const readPrayed = (): number[] => { try { return JSON.parse(localStorage.getItem(PRAYED) ?? "[]"); } catch { return []; } };
const FEED = "cubic-bezier(.65,0,.35,1)";
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while moving from one day to another, so the new page slides up; a first visit just finds it there. */
let arriving = false;

/** The torn edge: an uneven line across the top of the page. */
function jag(w: number, seed: number) {
  const r = (k: number) => { const x = Math.sin(k) * 43758.5453; return x - Math.floor(x); };
  const p: string[] = [];
  for (let x = 0, i = 0; x < w; x += 9 + r(seed * 3 + i * 7.7) * 9, i++) p.push(`${x.toFixed(1)}px ${((i % 2 ? 4 : 0) + r(seed + i * 12.9898) * 7).toFixed(1)}px`);
  return `polygon(${p.join(",")},${w}px 5px,100% 100%,0 100%)`;
}

/**
 * One day of the Week of Prayer & Fasting as a page on a tear-off pad (user's pick, 2026-12-30). Built for the phone
 * first: pull the page down with a thumb, or tap the button, and the day's poster and devotional are underneath.
 * Approved exception to the motion tokens: while it is held the page follows the finger, and once torn it falls with
 * its own weight. Pushing up, or pulling when the screen is not at the top, scrolls as usual. Without scripts the
 * devotional simply follows the page (see the noscript rule in FastingDay).
 */
export function TearOffDay({ day, days, prayer, cover, children, after }: {
  day: TearDay; days: TearDay[]; prayer: string; cover: React.ReactNode; children: React.ReactNode; after: React.ReactNode;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0);   // a fresh prayer each time the page goes back on
  const [prayed, setPrayed] = useState<number[]>([]);
  const page = useRef<HTMLElement>(null);
  const under = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const tear = useRef<() => void>(() => {});
  const next = days[day.n];

  const slideUp = () => page.current?.animate(
    calm() ? { opacity: [0, 1] } : { transform: ["translateY(100%)", "none"] },
    { duration: calm() ? T.quick : T.base, easing: FEED },
  );

  useEffect(() => {
    setPrayed(readPrayed());
    if (arriving) { arriving = false; slideUp(); button.current?.focus({ preventScroll: true }); }
  }, []);

  useEffect(() => {
    const c = page.current;
    if (!c || open) return;
    let x = 0, y = 0, rot = 0, gap = 0, free = false, falling = false, raf = 0;
    let held: { sx: number; sy: number; lx: number; ly: number; t: number; vx: number; vy: number } | null = null;
    const put = () => { c.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg)`; };
    const rip = (on: boolean) => { free = on; c.style.clipPath = on ? jag(c.clientWidth, day.n) : ""; };
    const reset = () => { x = y = rot = 0; c.style.transform = ""; rip(false); };
    const gone = () => { setOpen(true); reset(); requestAnimationFrame(() => under.current?.focus({ preventScroll: true })); };

    const fall = (vx: number, vy: number) => {
      if (falling) return;
      falling = true; held = null;
      cancelAnimationFrame(raf);
      if (calm()) { c.animate({ opacity: [1, 0] }, { duration: T.quick }).finished.then(gone, () => {}); return; }
      rip(true);
      const spin = Math.max(-60, Math.min(60, vx * .05 + rot * 2 + (rot ? 0 : 8))), end = c.clientHeight + c.clientWidth * .4;
      vy = Math.max(vy, 120);
      let t0 = performance.now();
      const step = (t: number) => {
        const dt = Math.max(0, Math.min(.032, (t - t0) / 1000)); t0 = t;
        vy += 4200 * dt; y += vy * dt; x += vx * dt; rot += spin * dt; put();
        if (y < end) raf = requestAnimationFrame(step); else gone();
      };
      raf = requestAnimationFrame(step);
    };
    /* let go early: a critically damped spring, so it settles without a bounce */
    const settle = (vx: number, vy: number) => {
      const w = 2 * Math.PI / .34;
      let t0 = performance.now();
      const step = (t: number) => {
        const dt = Math.max(0, Math.min(.032, (t - t0) / 1000)); t0 = t;
        vx += (-w * w * x - 2 * w * vx) * dt; vy += (-w * w * y - 2 * w * vy) * dt;
        x += vx * dt; y += vy * dt; rot -= rot * Math.min(1, dt * 14);
        if (Math.abs(x) + Math.abs(y) < .4 && Math.abs(vx) + Math.abs(vy) < 8) return reset();
        put(); raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const grab = (px: number, py: number, t: number) => {
      cancelAnimationFrame(raf);
      held = { sx: px - x, sy: py - y, lx: px, ly: py, t, vx: 0, vy: 0 };
    };
    const move = (px: number, py: number, t: number) => {
      if (!held) return;
      const dx = px - held.sx, dy = py - held.sy, dt = Math.max(t - held.t, 4);
      held.vx = (px - held.lx) / dt * 1000; held.vy = (py - held.ly) / dt * 1000;
      held.lx = px; held.ly = py; held.t = t;
      if (!free) {   // the glue holds for the first 64px, then it rips
        const p = Math.max(0, dy);
        x = dx * .06; y = dy < 0 ? -Math.sqrt(-dy) : p * .3; rot = dx * .004;
        if (p <= 64) return put();
        gap = p - y; rip(true);
      }
      gap *= .72; x = dx * (1 - gap / 64 * .5); y = Math.max(-24, dy - gap); rot = Math.max(-14, Math.min(14, dx * .035));
      put();
    };
    const release = (t: number, cancelled: boolean) => {
      if (!held) return;
      const g = held; held = null;
      const rest = cancelled || t - g.t > 50, vx = rest ? 0 : g.vx, vy = rest ? 0 : g.vy;
      if (free && !cancelled && vy > -200 && (y > c.clientHeight * .24 || vy > 500)) fall(vx * .6, vy); else settle(vx, vy);
    };

    /* Touch: the first move decides. Down from the top of the screen pulls the page; anything else is a normal scroll. */
    let from: { x: number; y: number } | null = null, mode: "" | "pull" | "scroll" = "";
    const ts = (e: TouchEvent) => {
      if (falling) return;
      if (e.touches.length > 1) { mode = "scroll"; release(e.timeStamp, true); return; }
      from = { x: e.touches[0].clientX, y: e.touches[0].clientY }; mode = "";
      if (y !== 0 || free) { mode = "pull"; grab(from.x, from.y, e.timeStamp); }   // caught on its way back
    };
    const tm = (e: TouchEvent) => {
      if (!from || falling) return;
      const p = e.touches[0];
      if (!mode) {
        const dx = p.clientX - from.x, dy = p.clientY - from.y;
        if (!dx && !dy) return;
        mode = scrollY <= 2 && dy > 0 && dy > Math.abs(dx) ? "pull" : "scroll";
        if (mode === "pull") grab(p.clientX, p.clientY, e.timeStamp);
      }
      if (mode !== "pull") return;
      if (e.cancelable) e.preventDefault();
      move(p.clientX, p.clientY, e.timeStamp);
    };
    const te = (e: TouchEvent) => { from = null; release(e.timeStamp, e.type === "touchcancel"); };

    /* Mouse and pen */
    const pd = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button || falling || (e.target as Element).closest("button")) return;
      c.setPointerCapture(e.pointerId); grab(e.clientX, e.clientY, e.timeStamp);
    };
    const pm = (e: PointerEvent) => { if (e.pointerType !== "touch") move(e.clientX, e.clientY, e.timeStamp); };
    const pu = (e: PointerEvent) => { if (e.pointerType !== "touch") release(e.timeStamp, e.type === "pointercancel"); };

    c.addEventListener("touchstart", ts, { passive: true });
    c.addEventListener("touchmove", tm, { passive: false });
    c.addEventListener("touchend", te); c.addEventListener("touchcancel", te);
    c.addEventListener("pointerdown", pd); c.addEventListener("pointermove", pm);
    c.addEventListener("pointerup", pu); c.addEventListener("pointercancel", pu);
    tear.current = () => fall(0, 0);
    return () => {
      cancelAnimationFrame(raf);
      c.removeEventListener("touchstart", ts); c.removeEventListener("touchmove", tm);
      c.removeEventListener("touchend", te); c.removeEventListener("touchcancel", te);
      c.removeEventListener("pointerdown", pd); c.removeEventListener("pointermove", pm);
      c.removeEventListener("pointerup", pu); c.removeEventListener("pointercancel", pu);
    };
  }, [open, day.n]);

  const putBack = () => {
    setOpen(false); setRound((r) => r + 1);
    scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(() => { slideUp(); button.current?.focus({ preventScroll: true }); });
  };
  const amen = () => {
    const all = [...new Set([...readPrayed(), day.n])];
    setPrayed(all);
    try { localStorage.setItem(PRAYED, JSON.stringify(all)); } catch { /* private browsing: it lasts for this visit */ }
  };

  return (
    <>
      <nav className="dt-days" aria-label="The seven days">
        {days.map((d) => (
          <Link key={d.n} href={d.href} className={prayed.includes(d.n) ? "done" : undefined} aria-current={d.n === day.n ? "page" : undefined}
            aria-label={`${d.when}: ${d.theme}${prayed.includes(d.n) ? ", prayed" : ""}`} onClick={() => { if (d.n !== day.n) arriving = true; }}>
            {d.short}<b>{d.date}</b>
          </Link>
        ))}
      </nav>
      <div className={open ? "dt-stage open" : "dt-stage"}>
        <div className="dt-under" ref={under} tabIndex={-1} inert={!open}>
          {children}
          <PrayAlong key={round} prayer={prayer} today={day.weekday} next={next?.weekday} onAmen={amen}
            onDone={() => { if (next) { arriving = true; router.push(next.href); } else scrollTo({ top: 0 }); }} />
          <div className="dt-end">
            <button className="dt-back" onClick={putBack}>Put the page back</button>
            {after}
          </div>
        </div>
        <section className="dt-page" ref={page} hidden={open} data-ink={(day.n - 1) % 3} aria-label={day.when}>
          {cover}
          <div className="dt-say">
            <p className="lbl">{day.when.toUpperCase()}</p>
            <p className="dt-theme">{day.theme}</p>
            <div className="dt-cta">
              <button className="btn btn-v" ref={button} onClick={() => tear.current()}>Tear off {day.weekday}</button>
              <span>or pull the page down</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
