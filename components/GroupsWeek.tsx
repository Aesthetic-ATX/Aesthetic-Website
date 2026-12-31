"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { type Now, austinNow, dayOf, fmt, previewing } from "@/components/austin";
import { WhatsHappening } from "@/components/WhatsHappening";
import { RequestSlip } from "@/components/RequestSlip";
import { opener, waLink, waNumber } from "@/components/slip";
import { groups, meeting, monthDay, type Group } from "@/data/groups";
import { inStripWeek, owns, phase, upcoming } from "@/data/events";
import { T } from "@/components/motion";

/* The week strip and the flyer wall (prototypes/groups-2, option E, chosen 2026-10-01).
   The strip is this week, Monday to Sunday, in Austin time. Selecting a group day gives it a black
   bar and a line that runs down to that group's flyer. A group stays up next for all of its day.
   Phones and small tablets (most visitors, per Vercel Analytics) get the user's design of 2026-10-01:
   the strip keeps only Wed, Sat and Sun, and only the selected group's poster shows.

   Everything that depends on today's date waits for the browser (see austin.ts). Until then the strip
   shows days and times with no dates or marks. The clock is read again every minute, so a page left
   open rolls over on time. What's happening renders after the strip and shares its clock; in an
   event's own week the strip's day carries a tab down to it. */

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const sorted = [...groups].sort((a, b) => a.weekday - b.weekday);
const byDay = new Map(sorted.map((g) => [g.weekday, g]));
const key = (g: Group) => g.day.toLowerCase();

/** A group stays current all of its day, then rolls to next week (user's rule, 2026-10-01). */
const isPast = (g: Group, now: Now) => g.weekday < now.wd;

/** The group that meets soonest, skipping weeks off. */
const soonest = (now: Now) =>
  sorted.reduce((a, b) => (meeting(b, now.iso).back < meeting(a, now.iso).back ? b : a));

/** What the slip says about where to go. A moving group names this week's place until that day is over. */
function whereFor(g: Group, now: Now | null) {
  if (g.trail && now && now.iso <= g.trail.date) {   // never before the browser knows the date: an old trail would sit in the server's HTML
    const label = now.iso === g.trail.date ? "TODAY'S TRAIL" : `THIS ${g.day === "SUN" ? "SUNDAY" : g.day}`;
    return { label, venue: g.trail.venue, street: g.trail.street, map: g.trail.map };
  }
  if (g.trail) return { label: "WHERE", venue: g.where[0], street: g.note ?? g.where[1] };
  return { label: "WHERE", venue: g.where[0], street: g.where[1], map: g.directions };
}

const inkVar = (g: Group) => ({ "--c": `var(--${g.ink})`, "--c-past": `var(--${g.ink}-past-exp)` }) as React.CSSProperties;
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const solo = () => matchMedia("(max-width:900px)").matches;   // one poster at a time

export function GroupsWeek() {
  const [now, setNow] = useState<Now | null>(null);
  const [sel, setSel] = useState<Group | null>(null);
  const [asking, setAsking] = useState<Group | null>(null);   // the flyer whose request slip is open
  const rig = useRef<HTMLDivElement>(null);
  const week = useRef<HTMLElement>(null);
  const wire = useRef<SVGPathElement>(null);
  const drawn = useRef(false);

  const next = now ? soonest(now) : null;
  const ev = now ? upcoming(now) : null;
  // from noon on an event's day to its last song, the evening is the event's: no group is "next"
  const evOwns = !!(ev && now && owns(ev, now));
  const tab = !!(ev && now && inStripWeek(ev, now));
  const tabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const n = austinNow();
    setNow(n);
    setSel(soonest(n));
    if (previewing()) return;   // a preview stays at the moment asked for
    const t = setInterval(() => setNow(austinNow()), 60_000);
    return () => clearInterval(t);
  }, []);

  /* In an event's week its day in the strip carries a tab down to What's happening. The tab sits over the
     bottom of that day (it can't live inside the day's own link), and the day grows to make room. */
  useEffect(() => {
    const r = rig.current, w = week.current, c = tabRef.current;
    if (!tab || !ev || !r || !w || !c) return;
    const cell = w.children[ev.weekday] as HTMLElement;
    const place = () => {
      cell.style.paddingBottom = "";
      if (!cell.offsetParent) { c.style.visibility = "hidden"; return; }   // an empty day, hidden on phones
      c.style.width = Math.max(cell.offsetWidth - 16, 60) + "px";
      cell.style.paddingBottom = parseFloat(getComputedStyle(cell).paddingBottom) + c.offsetHeight + 12 + "px";
      const R = r.getBoundingClientRect(), b = cell.getBoundingClientRect();
      c.style.left = b.left - R.left + 8 + "px";
      c.style.top = b.bottom - R.top - 18 - c.offsetHeight + "px";   // just above the day's black bar
      c.style.visibility = "";
    };
    place();
    addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => { removeEventListener("resize", place); cell.style.paddingBottom = ""; };
  }, [tab, ev, now]);

  const toEvent = () => {
    document.getElementById("whats-happening")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
    setTimeout(() => dispatchEvent(new Event("wh:ping")), reduced() ? 0 : T.base + T.step);   // once the scroll has landed
  };

  /* The line: from the bottom of the selected day down to its flyer's tape. It drops, runs across at a
     height shared by every flyer on show, then drops onto the tape. It aims at the flyer's top centre,
     which the tilt pivots on, so a flyer mid-animation doesn't throw it off. */
  const draw = useCallback((animate: boolean) => {
    const r = rig.current, w = week.current, p = wire.current;
    if (!r || !w || !p || !sel) return;
    const R = r.getBoundingClientRect();
    const y0 = w.getBoundingClientRect().bottom - R.top;
    const d = w.querySelector(`[data-k="${key(sel)}"]`)!.getBoundingClientRect();
    const x0 = d.left + d.width / 2 - R.left;
    const shown = [...r.querySelectorAll<HTMLElement>(".flyer")].filter((f) => f.offsetParent).map((f) => f.getBoundingClientRect());
    const f = r.querySelector(`#f-${key(sel)}`)!.getBoundingClientRect();
    const tapeTop = (x: DOMRect) => x.top - R.top - 16;   // the tape sits 16px above the flyer
    const bus = y0 + (Math.min(...shown.map(tapeTop)) - y0) * 0.45;
    const x1 = f.left + f.width / 2 - R.left;
    // if the day sits over the tape, drop straight down; a few px of step reads as a glitch, not a route
    const path = Math.abs(x1 - x0) < 40 ? `M${x0} ${y0}V${tapeTop(f) + 4}` : `M${x0} ${y0}V${bus}H${x1}V${tapeTop(f) + 4}`;
    p.setAttribute("d", path);
    p.style.setProperty("--len", String(Math.ceil(p.getTotalLength())));
    const svg = p.ownerSVGElement!;
    svg.classList.remove("draw");
    if (animate && !reduced()) { void svg.getBoundingClientRect(); svg.classList.add("draw"); }
  }, [sel]);

  // first line waits for the flyers to finish pinning up (~1s); later selections draw at once
  useEffect(() => {
    if (!sel) return;
    if (drawn.current) { draw(true); return; }
    const t = setTimeout(() => { drawn.current = true; draw(true); }, reduced() ? 0 : 1000);
    return () => clearTimeout(t);
  }, [sel, draw]);

  useEffect(() => {
    const r = rig.current;
    if (!r) return;
    // redraw when the width changes; a poster swap changes only the height, and must not cut the draw-in short
    let width = r.offsetWidth;
    const ro = new ResizeObserver(() => { if (r.offsetWidth !== width && drawn.current) draw(false); width = r.offsetWidth; });
    ro.observe(r);
    return () => ro.disconnect();
  }, [draw]);

  const repin = (f: HTMLElement, ms: number) => {
    f.classList.remove("lit");
    void f.offsetWidth;
    setTimeout(() => f.classList.add("lit"), reduced() ? 0 : ms);
  };
  const pick = (e: React.MouseEvent<HTMLAnchorElement>, g: Group) => {
    e.preventDefault();
    if (g === sel && solo()) return;
    const f = document.getElementById(`f-${key(g)}`)!;
    drawn.current = true;
    setSel(g);
    if (solo()) setAsking(null);
    history.replaceState(null, "", `#f-${key(g)}`);
    if (solo()) {
      // the new poster pins up in place of the old one; the line redraws to it (no jump, no focus move)
      const paper = f.querySelector<HTMLElement>(".flyer-paper")!;
      paper.style.animation = "none";
      void paper.offsetWidth;
      paper.style.animation = "";
      paper.style.animationDelay = "0s";
    } else {
      // stay put so the line can be seen landing; scroll only if the strip or the tape is off screen
      const w = week.current!.getBoundingClientRect(), t = f.querySelector(".tape")!.getBoundingClientRect();
      if (w.top < 60 || t.top > innerHeight - 120) rig.current!.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
      repin(f, T.base + 4 * T.step);
    }
  };

  const span = now
    ? `${fmt(dayOf(now, 0), { month: "short", day: "numeric" })} to ${fmt(dayOf(now, 6), { month: "short", day: "numeric" })}`.toUpperCase()
    : null;

  return (
    <>
      <p className="lbl gw-lbl">
        <span className="gw-lbl-wk">THIS WEEK{span ? <span className="gw-span"> · {span}</span> : null}</span>
        {/* phones: past days show next week's date, so no fixed range */}
        <span className="gw-lbl-up">COMING UP</span>
      </p>
      <div className="gw-rig" ref={rig}>
        <svg className="gw-wire" aria-hidden><path ref={wire} /></svg>
        <nav
          className="gw-week"
          ref={week}
          aria-label="Groups this week"
          style={{ "--cols": DAYS.map((_, wd) => (byDay.has(wd) ? "minmax(0,1.5fr)" : "minmax(0,.75fr)")).join(" ") } as React.CSSProperties}
        >
          {DAYS.map((n, wd) => {
            const g = byDay.get(wd);
            const past = !!(g && now && isPast(g, now));
            const today = now?.wd === wd;
            const m = g && now ? meeting(g, now.iso) : null;
            const d = now ? dayOf(now, past ? wd + 7 : wd) : null;
            const date = (
              <span className="gw-date">
                {d ? fmt(d, { month: "short", day: "numeric" }).toUpperCase() : " "}
              </span>
            );
            const head = (
              <span>
                <span className="gw-d">{n}</span>
                <br />
                <span className="gw-tag">
                  {m?.off ? "NO MEETING" : past ? "NEXT WEEK" : today ? "TODAY" : " "}
                </span>
              </span>
            );
            if (!g) return <div key={n} className={`gw-day gw-off${today ? " gw-today" : ""}`} aria-hidden>{head}{date}</div>;
            return (
              <a
                key={n}
                href={`#f-${key(g)}`}
                data-k={key(g)}
                className={`gw-day${today ? " gw-today" : ""}${past ? " gw-past" : ""}${m?.off ? " gw-none" : ""}`}
                style={inkVar(g)}
                aria-current={sel === g ? "true" : undefined}
                aria-label={`${g.name}, ${g.when}${m?.off ? `. No meeting ${monthDay(m.date)}. Back ${monthDay(m.back)}` : d ? `. Next: ${fmt(d, { weekday: "long", month: "long", day: "numeric" })}` : ""}${g === next && !evOwns ? ", next up" : ""}`}
                onClick={(e) => pick(e, g)}
              >
                {head}
                {g === next && !evOwns ? <span className="gw-stamp">NEXT<span className="gw-up"> UP</span></span> : null}
                <span>
                  <span className="gw-t">{g.time.replace(/(am|pm)$/, "")}<small>{g.time.match(/(am|pm)$/)?.[1]}</small></span>
                  <span className="gw-nm">{g.short ?? g.name}</span>
                </span>
                {date}
              </a>
            );
          })}
        </nav>

        {tab && ev && now ? (
          <button
            ref={tabRef}
            type="button"
            className={`gw-evtab${phase(ev, now) !== "ahead" ? " tonight" : ""}`}
            aria-label={`${ev.name}, ${ev.dayLong} at ${ev.start}: see What's happening below`}
            onClick={toEvent}
            style={{ visibility: "hidden" }}
          >
            {phase(ev, now) === "live" ? "ON NOW · " : phase(ev, now) === "today" ? "TONIGHT · " : "+ "}
            {phase(ev, now) === "live" ? null : <span className="gw-evtab-t">{ev.start.toUpperCase()} </span>}
            {ev.short.toUpperCase()}
          </button>
        ) : null}

        {/* Each poster taped to the board, with one slip under it: where it meets, who to message */}
        <div className="gw-board">
          {sorted.map((g, i) => {
            const w = whereFor(g, now);
            const m = now ? meeting(g, now.iso) : null;
            return (
              <article key={g.name} id={`f-${key(g)}`} className={`flyer${sel === g ? " on" : ""}${asking === g ? " asking" : ""}`} style={{ ...inkVar(g), "--i": i } as React.CSSProperties} aria-label={`${g.name}, ${g.when}`}>
                <div className="flyer-paper">
                  <span className="flyer-ink" aria-hidden />
                  <span className="tape" aria-hidden />
                  <div className="flyer-sheet">
                    {/* the poster and its back share one cell: the email form prints over the poster's space, so the
                        flyer keeps its height (and grows only if a note makes the form taller than the poster) */}
                    <div className="flyer-face">
                      {g.photo.src ? (
                        <Image
                          src={g.photo.src}
                          alt={g.photo.alt}
                          width={1320}
                          height={1983}
                          sizes="(max-width: 900px) min(440px, 100vw), 360px"
                        />
                      ) : null}
                      {asking === g ? (
                        <RequestSlip
                          g={g}
                          venue={w.venue}
                          back={m?.off ? m.back : undefined}
                          onClose={() => { setAsking(null); document.getElementById(`rq-open-${key(g)}`)?.focus(); }}
                        />
                      ) : null}
                    </div>
                    {m?.off ? (
                      <p className="slip-none"><span className="lbl">NO MEETING {monthDay(m.date).toUpperCase()}</span> <b>Back {monthDay(m.back)}</b></p>
                    ) : null}
                    <div className="slip">
                      <div>
                        <p className="lbl">{w.label}</p>
                        <p>
                          {w.map ? (
                            <a className="slip-v slip-map" href={w.map} aria-label={`${w.venue}, ${w.street}: open in Google Maps`}>{w.venue}</a>
                          ) : (
                            <span className="slip-v">{w.venue}</span>
                          )}
                          {w.street ? <span className="slip-st">{w.street}</span> : null}
                        </p>
                      </div>
                      <div>
                        <p className="lbl">CONTACT</p>
                        <p className="slip-v">{g.contact.name}</p>
                        {/* the number became two buttons (2026-10-20): WhatsApp opens the chat with a first line
                            written; Email turns the poster over to a short form */}
                        <span className="rq-ways">
                          <a
                            className="rq-open rq-wa"
                            href={waLink(waNumber(g.contact.tel)!, opener(g))}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp ${g.contact.name} about ${g.name}`}
                          >
                            WHATSAPP
                          </a>
                          <button
                            type="button"
                            id={`rq-open-${key(g)}`}
                            className="rq-open"
                            aria-expanded={asking === g}
                            aria-controls={`rq-${key(g)}`}
                            aria-label={`Email ${g.contact.name} about ${g.name}`}
                            onClick={() => setAsking(asking === g ? null : g)}
                          >
                            EMAIL
                          </button>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {ev && now ? <WhatsHappening event={ev} now={now} /> : null}
    </>
  );
}
