import { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { SeriesInvite } from "@/components/SeriesInvite";
import { seriesOver } from "@/data/series";
import { hats } from "@/data/hats";
import { HatsTeaser } from "@/components/HatsTeaser";
import { TaglineBlank } from "@/components/TaglineBlank";
import { VisitTeaser } from "@/components/VisitTeaser";
import { PlayOnce } from "@/components/PlayOnce";
import { HolidayBoard } from "@/components/HolidayBoard";
import { FastingWeek } from "@/components/FastingWeek";
import { austinToday } from "@/components/today";
import { fasting, holidays, inRange } from "@/data/holidays";

/** The rumor and the truth, one note each (DUMMY COPY, from the approved .docx). */
const rumors: [string, string][] = [["distant", "present"], ["boring", "creative"], ["disconnected", "actively involved"]];

const heroAlt =
  "A musician plays bass on stage at a table of pedals, in front of green and yellow chevron projections, beside the words come as you are";
const heroCommon = { alt: heroAlt, sizes: "100vw", loading: "eager" as const, fetchPriority: "high" as const };
const { props: { srcSet: heroDesktop } } = getImageProps({ ...heroCommon, src: "/images/hero-full-v4.jpg", width: 1672, height: 941 });
const { props: { srcSet: heroMobile, ...heroRest } } = getImageProps({ ...heroCommon, src: "/images/hero-mobile-v2.jpg", width: 1122, height: 1402 });

/* Rebuilt hourly, so the series section drops out on the Monday after its last Sunday without a deploy. */
export const revalidate = 3600;

export default function Home() {
  const today = austinToday();
  const showSeries = !seriesOver(today);
  const showHolidays = inRange(today, holidays.from, holidays.to);
  const showFasting = inRange(today, fasting.from, fasting.to);
  // No preload() for the hero (removed 2026-10-28): every page prefetches "/" for the nav, and the
  // prefetch carried the hint, so each page downloaded this photo at high priority. The <picture> is
  // in the first HTML with fetchPriority high, which the browser's preload scanner already finds.
  return (
    <>
      {/* Hero: the whole 16:9 photo as a plate, then a caption row on the sky
          field (prototypes/hero-full.html, variant B, 2026-09-22). The photo
          carries the wordmark, the tagline and the handle, so it is never
          cropped and nothing is set over it. The sky band for this page lives
          in the caption. */}
      <section className="hero" id="visit">
        <div className="hero-plate">
          {/* Source: ~/Desktop/Aesthetic (09:29) Hero Image.png (1672x941), supplied 2026-09-29: the
              wordmark now reads "Aesthetic", capitalised at Pastor John's request.
              Filename is versioned on every swap: a reused name leaves browsers on the cached copy. */}
          {/* Art direction (mobile-first pass, 2026-10-19): phones get the 4:5 version with larger lettering
              (~/Desktop/Aesthetic Stage_ Come As You Are.png, 1122x1402, the capital-A wordmark), wider screens the 16:9 plate. The frame keeps
              each one's shape, so nothing shifts while it loads. */}
          <picture>
            <source media="(min-width: 601px)" srcSet={heroDesktop} sizes="100vw" />
            <img {...heroRest} srcSet={heroMobile} className="hero-img" alt={heroAlt} />
          </picture>
        </div>
        <div className="hero-cap f-sky">
          <div className="wrap hero-cap-in">
            <div className="hero-when">
              <span className="lbl">NON-DENOMINATIONAL &middot; EAST AUSTIN</span>
              <h1 className="h1">{site.service.day}<br />at {site.service.time}</h1>
            </div>
            {/* The address is the directions link, as on /visit. The one button goes to
                /visit: a full-width violet Directions pill read as a paywall pop-up on
                phones (team feedback, 2026-09-28). */}
            <p className="hero-where">
              <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer">
                {site.address.street}, {site.address.city} {site.address.region} {site.address.postalCode}
              </a>
            </p>
            <div className="hero-actions">
              <Link href="/visit" className="btn btn-v">Plan your visit</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Holiday schedule (2026-12-11): straight after the hero while the window is open, because it is
          time-sensitive (Dec 14 to Jan 3), then the Week of Prayer & Fasting strip (Jan 4 to 10). */}
      {showHolidays && (
        <section className="sec sec-holidays" id="holidays">
          <div className="wrap"><HolidayBoard today={today} /></div>
        </section>
      )}
      {showFasting && (
        <section className="sec sec-holidays" id="fasting">
          <div className="wrap"><FastingWeek today={today} /></div>
        </section>
      )}

      {/* About preview, "The rumors" (2026-12-11, the user's pick after five rounds, prototypes/about-b.html;
          it replaced the Not / Is ledger, which echoed the ruled Our Values list on /about). The sentence
          frame is said once in two halves: grey "You may have heard / God is..." and a green stamp
          "Actually, He's...". Three taped notes fill it in: the rumor struck (grey, like the first half),
          the truth stamped (green, like the second). The notes are the Groups flyer: white sheet, 3px key,
          tilt, a stone block out of register, citron tape. The visual is aria-hidden; the sr-only paragraph
          carries the sentence. Motion, once: the stamp presses, the notes pin up, then note by note the
          strike draws and the stamp presses down. */}
      <PlayOnce className="about f-about rm" aria-labelledby="about-title" threshold={0.25}>
        <div className="wrap">
          <span className="lbl">ABOUT AESTHETIC</span>
          {/* DUMMY COPY: shortened from the mission so it sets on two lines. */}
          <h2 className="about-title" id="about-title">The beauty of God, <em className="sp">in life and culture.</em></h2>
          {/* DUMMY COPY (all of this section's lines): final wording to be OK'd by John. */}
          <p className="sr-only">You may have heard God is distant, boring, or disconnected from everyday life. Actually, He is present, creative, and actively involved. We think God is better than the rumors.</p>
          <div className="rm-sub" aria-hidden="true">
            <p className="rm-heard"><span className="sp">You may have heard</span><b>God is&hellip;</b></p>
            <span className="rm-arrow">&rarr;</span>
            <p className="rm-reply"><span className="rm-stamp rm-key">Actually, He&rsquo;s&hellip;</span></p>
          </div>
          <div className="rm-board" aria-hidden="true">
            {rumors.map(([no, yes], k) => (
              <div className="rm-note" key={no} style={{ "--k": k } as CSSProperties}>
                <div className="rm-paper">
                  <span className="rm-ink" />
                  <div className="rm-sheet">
                    <span className="tape" />
                    <s className="rm-no">{no}</s>
                    <span className="rm-yes"><span className="rm-stamp">{yes}</span></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="rm-foot">
            <p aria-hidden="true">We think God is better than the rumors.</p>
            <Link href="/about" className="btn btn-o">Meet the church</Link>
          </div>
        </div>
      </PlayOnce>

      {/* The current series (2026-10-19, replaced the weekly message card; a crossword for Good
          Company, 2026-11-09; the signed invitation for The Quest, 2026-12-08). Above the tagline so the newest thing on the page comes first. Left out between series. */}
      {showSeries && (
        <section className="sec sec-series">
          <div className="wrap">
            <SeriesInvite today={today} />
          </div>
        </section>
      )}

      {/* The tagline, then the invitation to visit. The Aesthetic Weekly was
          removed from the homepage on 2026-09-17: its story became /visit,
          and this card is what hands off to it. */}
      {/* No top padding while the series section above supplies the full section gap. */}
      {/* The hats teaser (2026-10-28): under the series while one runs, else straight after About. */}
      {hats.show && (
        <section className={`sec sec-hats${showSeries ? " sec-flush-top" : ""}`} aria-label="New hats">
          <div className="wrap">
            <HatsTeaser />
          </div>
        </section>
      )}

      <section className={`sec${showSeries || hats.show ? " sec-flush-top" : ""}`}>
        <div className="wrap">
          <TaglineBlank />

          <VisitTeaser />
        </div>
      </section>
    </>
  );
}
