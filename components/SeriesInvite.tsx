"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { series, seriesOver, invite } from "@/data/series";
import { austinNow } from "@/components/austin";
import { drawInviteCard } from "@/components/inviteCard";

/** "2026-12-06" -> "DEC 6". Parsed as UTC so no time zone shifts the day. */
const short = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).toUpperCase();
/** "2026-12-20" -> "Sunday, December 20". */
const long = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
const weekOf = (today: string) => {
  const i = series.weeks.findIndex((w) => w.date >= today);
  return i === -1 ? series.weeks.length : i;
};
const clean = (v: string) => v.replace(/\s+/g, " ").trim().slice(0, 18);

const LAST = series.weeks.length - 1;
/** The Sunday the card invites to: week `i` of the series. */
const what = (i: number) => `${series.title}, week ${i + 1}: ${series.weeks[i].title}`;
const when = (i: number) => `${long(series.weeks[i].date)} · ${site.service.time}`;
const WHERE = `${site.address.street}, East Austin`;
const DOMAIN = "aestheticatx.org";
/** The greeting's two lines (split at the full stop), and the loop drawn round them: one hand stroke
 *  that runs a little past where it started. Normalised to a 100x40 box the SVG stretches to fit. */
const [G1, ...GR] = invite.greeting.split(/(?<=\.)\s+/);
const G2 = GR.join(" ");
const LOOP = (() => {
  const pts: string[] = [];
  const a0 = Math.PI * 0.62, a1 = a0 + Math.PI * 2.12, n = 64;
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n), g = 1 + 0.05 * (i / n), r = -0.06;
    const ex = Math.cos(a) * 48 * g, ey = Math.sin(a) * 17 * g;
    pts.push(`${(50 + ex * Math.cos(r) - ey * Math.sin(r)).toFixed(2)} ${(20 + ex * Math.sin(r) + ey * Math.cos(r)).toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
})();
const STAR = "M50 6 L57 43 L94 50 L57 57 L50 94 L43 57 L6 50 L43 43 Z";
const message = (to: string, i: number) =>
  `${to}, ${invite.greeting} ${series.title} at Aesthetic: ${long(series.weeks[i].date)} at ${site.service.time}, ${WHERE}. https://${DOMAIN}`;

type Box = { l: number; t: number; r: number; b: number };

const setFont = (x: CanvasRenderingContext2D, size: number, serif = false, weight = 500) => {
  x.font = `${serif ? "italic " : ""}${weight} ${size}px ${serif ? "Spectral, Georgia, serif" : "Jost, Futura, sans-serif"}`;
};

/**
 * The Quest on the homepage (2026-12-08, the user's pick from prototype round 5, J2 "Sign the
 * invitation"). Dec 13 is "A name and a mission": giving a name is saying yes. The visitor names a
 * friend, signs the card with a finger (or types their name), and sends it from their own phone:
 * the card (to this coming Sunday by default, or a later one the visitor picks) is drawn to a PNG in the browser and handed to the share sheet (WhatsApp, Messages...).
 * Where the browser cannot share files (desktop, Instagram's in-app browser) the image appears with
 * a save link. Nothing is stored or sent by the site. No motion of its own: the only thing that
 * moves is the visitor's pen.
 */
export function SeriesInvite({ today }: { today: string }) {
  const [cur, setCur] = useState(() => weekOf(today));
  const [over, setOver] = useState(false);
  const [to, setTo] = useState("");
  const [signed, setSigned] = useState(false);
  const [typing, setTyping] = useState(false);
  const [me, setMe] = useState("");
  const [card, setCard] = useState<{ url: string; note: string } | null>(null);
  // Which Sunday the card invites to: this coming Sunday unless the visitor picks a later one.
  const [pick, setPick] = useState<number | null>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const box = useRef<Box | null>(null);
  const pen = useRef<{ x: number; y: number; t: number; w: number } | null>(null);

  useEffect(() => {
    const iso = austinNow().iso;
    setCur(weekOf(iso));
    setOver(seriesOver(iso));
  }, []);

  // The pad's backing store follows its size (and the screen's pixel density). A resize keeps what
  // is already signed, at the same place in CSS pixels, so the signature never vanishes.
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    let dpr = 0;
    const fit = () => {
      const r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      if (c.width === Math.round(r.width * d) && c.height === Math.round(r.height * d)) return;
      let keep: HTMLCanvasElement | null = null;
      if (dpr && c.width && c.height) {
        keep = document.createElement("canvas");
        keep.width = c.width; keep.height = c.height;
        keep.getContext("2d")!.drawImage(c, 0, 0);
      }
      c.width = Math.round(r.width * d); c.height = Math.round(r.height * d);
      const x = c.getContext("2d")!;
      x.setTransform(d, 0, 0, d, 0, 0); x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#000";
      if (keep) x.drawImage(keep, 0, 0, keep.width / dpr, keep.height / dpr);
      dpr = d;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    return () => ro.disconnect();
  }, [over]);

  useEffect(() => () => { if (card) URL.revokeObjectURL(card.url); }, [card]);

  if (over) return null;

  const now = cur <= LAST ? cur : null;
  const wk = pick !== null && pick >= cur ? pick : Math.min(cur, LAST);
  const later = series.weeks.map((w, i) => ({ w, i })).filter(({ i }) => i >= cur);
  const name = clean(to);
  const ready = !!name && signed;
  const ctx = () => cv.current!.getContext("2d")!;
  const grow = (x: number, y: number) => {
    const b = box.current;
    box.current = b ? { l: Math.min(b.l, x), t: Math.min(b.t, y), r: Math.max(b.r, x), b: Math.max(b.b, y) } : { l: x, t: y, r: x, b: y };
  };
  const at = (e: React.PointerEvent) => {
    const r = cv.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp };
  };
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    if (me) { clear(); setMe(""); }
    const p = at(e);
    pen.current = { ...p, w: 3 };
    grow(p.x, p.y);
  };
  const move = (e: React.PointerEvent) => {
    const last = pen.current;
    if (!last) return;
    const p = at(e);
    const v = Math.hypot(p.x - last.x, p.y - last.y) / Math.max(1, p.t - last.t);
    const w = last.w * 0.7 + Math.max(1.6, 4.2 - v * 1.6) * 0.3;   // faster strokes run thinner, like a pen
    const x = ctx();
    x.lineWidth = w; x.beginPath(); x.moveTo(last.x, last.y); x.lineTo(p.x, p.y); x.stroke();
    grow(p.x, p.y);
    pen.current = { ...p, w };
  };
  const up = () => { if (pen.current) { pen.current = null; setSigned(true); } };
  function clear() {
    const c = cv.current;
    if (!c) return;
    ctx().clearRect(0, 0, c.width, c.height);
    box.current = null; setSigned(false); setCard(null);
  }
  const typeSig = (v: string) => {
    setMe(v);
    const c = cv.current!;
    ctx().clearRect(0, 0, c.width, c.height);
    box.current = null;
    const n = clean(v);
    if (!n) { setSigned(false); return; }
    const r = c.getBoundingClientRect(), x = ctx();
    setFont(x, Math.min(r.height * 0.55, 64), true);
    x.fillStyle = "#000";
    const tx = 44, ty = r.height * 0.72;
    x.fillText(n, tx, ty);
    const m = x.measureText(n);
    box.current = { l: tx, t: ty - m.actualBoundingBoxAscent, r: tx + m.width, b: ty + m.actualBoundingBoxDescent };
    setSigned(true);
  };

  const send = async () => {
    if (!ready || !box.current || !cv.current) return;
    await Promise.all([document.fonts.load("italic 500 60px Spectral"), document.fonts.load("500 40px Jost"), document.fonts.load("700 24px Jost")]);
    const pine = new window.Image();
    pine.src = "/images/invite-pine-ink-v1.png";
    await pine.decode().catch(() => {});
    const typed = clean(me);
    const k = drawInviteCard(document.createElement("canvas"), {
      to: name, greeting: invite.greeting, kicker: series.kicker, domain: DOMAIN, pine,
      rows: [["WHAT", what(wk)], ["WHEN", when(wk)], ["WHERE", WHERE]],
      sig: typed ? { text: typed } : { canvas: cv.current, box: box.current },
    });
    const blob = await new Promise<Blob | null>((r) => k.toBlob(r, "image/png"));
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const file = new File([blob], "christmas-invitation.png", { type: "image/png" });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: message(name, wk) });
        setCard({ url, note: "Sent. Here is a copy if you want to send it to someone else too." });
        return;
      }
    } catch (err) {
      if ((err as Error)?.name === "AbortError") { setCard({ url, note: "Not sent yet. Your card is here whenever you want it." }); return; }
    }
    setCard({ url, note: "Save the card, then send it from WhatsApp or Messages. On a phone you can also press and hold it." });
  };

  const hint = ready ? "Ready. Send the card itself, or just the words on WhatsApp."
    : !name ? "Add their name, then sign it." : "Now sign it.";

  return (
    <article className="sheet ser qi" aria-labelledby="series-title">
      <div className="dateline">
        <span>EAST AUSTIN</span>
        <span>
          {site.service.day.toUpperCase()} AT {site.service.time.toUpperCase()} &middot; {site.address.street.toUpperCase()}
        </span>
        <a href={site.instagram.url}>{site.instagram.handle.toUpperCase()}</a>
      </div>

      <div className="qi-box">
        <div className="qi-grid">
          <div className="qi-head">
            <p className="lbl">
              {series.kicker} &middot; {short(series.weeks[0].date)} TO {short(series.weeks[LAST].date)}
            </p>
            <h2 id="series-title" className="sp qi-title">{series.title}</h2>
            <p className="sp qi-lead">{series.subtitle} {invite.question}</p>
          </div>

          <div className="qi-ask">
            <label className="lbl" htmlFor="qi-to">WHO ARE YOU INVITING TO {short(series.weeks[wk].date)}?</label>
            <input id="qi-to" value={to} onChange={(e) => setTo(e.target.value)} maxLength={18}
              autoComplete="off" autoCapitalize="words" spellCheck={false} placeholder="Their first name" />
            {later.length > 1 && (
              <div className="qi-sun" role="group" aria-label="Which Sunday">
                {later.map(({ w, i }) => (
                  <button key={w.date} type="button" aria-pressed={i === wk} onClick={() => { setPick(i); setCard(null); }}>
                    {short(w.date)}{i === cur ? " · THIS SUNDAY" : ""}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* The card. What it says is what the image says. */}
          <div className="qi-card">
            <div className="qi-top">
              <span>AN INVITATION &middot; {series.kicker}</span>
              <svg viewBox="0 0 100 100" aria-hidden="true"><path d={STAR} /></svg>
            </div>
            <p className={`sp qi-to${name ? "" : " empty"}`}>{name || "Friend"},</p>
            {/* the greeting inside a hand-drawn sky loop, as on the sent image */}
            <div className="qi-gw">
              <svg className="qi-loop" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                <path d={LOOP} /><path d={LOOP} className="dry" />
              </svg>
              <p className="sp qi-greet">{G1}{G2 && <><br />{G2}</>}</p>
            </div>
            <dl className="qi-dl">
              <div><dt>WHAT</dt><dd>{what(wk)}</dd></div>
              <div><dt>WHEN</dt><dd>{when(wk)}</dd></div>
              <div><dt>WHERE</dt><dd>{WHERE}</dd></div>
            </dl>
            <div className="qi-from">
              <div className="qi-from-h">
                <span className="lbl">FROM</span>
                {(signed || me) && <button type="button" className="qi-mini" onClick={() => { clear(); setMe(""); }}>CLEAR</button>}
              </div>
              <div className={`qi-pad${signed ? " done" : ""}`}>
                <canvas ref={cv} role="img" aria-label="Signature pad: sign with your finger or mouse"
                  onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
                <svg className="qi-x" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 27 L27 5 M6 6 L26 26" /></svg>
                <svg className="qi-ul" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9 Q100 1 197 4" /></svg>
                <span className="qi-ph" aria-hidden="true">Sign here with your finger</span>
              </div>
              {typing ? (
                <div className="qi-ask qi-me">
                  <label className="lbl" htmlFor="qi-me">YOUR NAME</label>
                  <input id="qi-me" value={me} onChange={(e) => typeSig(e.target.value)} maxLength={18}
                    autoComplete="given-name" autoCapitalize="words" spellCheck={false} placeholder="Your first name" autoFocus />
                </div>
              ) : (
                <button type="button" className="qi-mini" onClick={() => setTyping(true)}>TYPE MY NAME INSTEAD</button>
              )}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- decoration, printed in black like the image */}
            <img className="qi-pine" src="/images/invite-pine-ink-v1.png" alt="" width={530} height={320} loading="lazy" />
            <p className="qi-dom">{DOMAIN.toUpperCase()}</p>
          </div>

          <div className="qi-act">
            <div className="qi-btns">
              <button type="button" className="btn btn-v" onClick={send} aria-disabled={!ready}>SEND THE INVITATION</button>
              {name ? (
                <a className="btn btn-o" href={`https://wa.me/?text=${encodeURIComponent(message(name, wk))}`} target="_blank" rel="noopener noreferrer">
                  TEXT ON WHATSAPP
                </a>
              ) : (
                <span className="btn btn-o" aria-disabled="true">TEXT ON WHATSAPP</span>
              )}
            </div>
            <p className="qi-hint" aria-live="polite">{hint} Nothing is saved or sent by this website; the card goes from your phone.</p>
            {card && (
              <div className="qi-out" aria-live="polite">
                <p className="lbl">YOUR INVITATION</p>
                {/* eslint-disable-next-line @next/next/no-img-element -- a blob made on this device */}
                <img src={card.url} alt={`Your invitation to ${name}`} width={1128} height={1394} />
                <p className="qi-hint">{card.note}</p>
                <a className="btn btn-o" href={card.url} download="christmas-invitation.png">SAVE THE CARD</a>
              </div>
            )}
          </div>

          <ol className="qi-weeks" aria-label="In this series">
            {series.weeks.map((w, i) => (
              <li key={w.date} className={i === now ? "now" : i < cur ? "past" : undefined} aria-current={i === now ? "true" : undefined}>
                <p className="lbl">{i === now ? <span className="xw-chip">{short(w.date)} &middot; THIS SUNDAY</span> : short(w.date)}</p>
                <div>
                  <h3 className="qi-wt">{w.title}</h3>
                  <p className="qi-wp">{w.line} {w.ref}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="ser-note xw-note">
        {series.poster && (
          <div className="ser-poster">
            <Image src={series.poster.src} alt={series.poster.alt} width={series.poster.width} height={series.poster.height}
              sizes="(max-width: 720px) min(420px, 100vw), 400px" fetchPriority="low" />
          </div>
        )}
        <div>
          {now !== null && (
            <div className="xw-this">
              <p className="lbl">THIS SUNDAY &middot; {short(series.weeks[now].date)} &middot; WEEK {now + 1} OF {series.weeks.length}</p>
              <h3 className="sp xw-this-t">{series.weeks[now].title}</h3>
              <p className="bd"><b>{series.weeks[now].ref}</b>. {series.weeks[now].gist}</p>
            </div>
          )}
          <p className="lbl">{series.noteLabel}</p>
          {series.note.map((para, i) => <p key={i} className="bd">{para}</p>)}
          <p className="sp qi-closer">{series.weeks.map((w) => w.line).join(" ")}</p>
        </div>
      </div>
    </article>
  );
}
