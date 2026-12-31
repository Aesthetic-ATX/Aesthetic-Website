import { getImageProps } from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { SeriesInvite } from "@/components/SeriesInvite";
import { seriesOver } from "@/data/series";
import { hats } from "@/data/hats";
import { HatsTeaser } from "@/components/HatsTeaser";
import { TaglineBlank } from "@/components/TaglineBlank";
import { VisitTeaser } from "@/components/VisitTeaser";
import { PhoneVideo } from "@/components/PhoneVideo";
import { PlayOnce } from "@/components/PlayOnce";
import { HeroVideo } from "@/components/HeroVideo";
import { HolidayBoard } from "@/components/HolidayBoard";
import { ThisSunday } from "@/components/ThisSunday";
import { nextSeries } from "@/data/sunday";
import { FastingWeek } from "@/components/FastingWeek";
import { austinToday } from "@/components/today";
import { fasting, holidays, inRange } from "@/data/holidays";

/** The rumor and the truth, one note each (DUMMY COPY, from the approved .docx). */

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
          {/* Wider screens, once per visit: the user's 3-second motion cut, ending on this same photo. */}
          <HeroVideo />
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

      {/* About preview, "God is an artist" (2026-12-14, the user's pick: prototypes/home-anim.html, option 1
          "Coming into focus", after the rumors notes repeated /about). Psalm 27:4 is where John's aim comes
          from (his bio on /about); the headline is the church's own line (shirts, footer); the sentence is the
          mission, verbatim. Motion, once: the verse comes into focus, the way eyes adjust when you gaze at
          something, then the reference, headline, sentence and button rise in.
          2026-12-30: the intro video in an iPhone on the right (the user's pick), the button moved under the words;
          the headline takes the green when John says it in the video. */}
      <PlayOnce className="about" aria-labelledby="about-title" watch=".gz-verse" threshold={0.6}>
        <div className="wrap gz">
          <div className="gz-words">
            <span className="lbl">ABOUT AESTHETIC</span>
            {/* DUMMY COPY: ESV wording; John to confirm the translation. */}
            <p className="gz-verse sp"><span>to gaze upon the beauty of the Lord</span></p>
            <p className="gz-ref gz-rise">Psalm 27:4</p>
            <h2 className="about-title gz-rise" id="about-title"><span>God is an artist.</span></h2>
            <p className="gz-line gz-rise">We exist to help people see and enjoy the beauty of God.</p>
          </div>
          <PhoneVideo />
          <Link href="/about" className="btn btn-v gz-rise">Meet the church</Link>
        </div>
      </PlayOnce>

      {/* This Sunday and the series after it (2026-12-31), below About at the user's ask. */}
      {today <= nextSeries.until && (
        <section className="sec sec-sunday" id="sunday">
          <div className="wrap"><ThisSunday today={today} /></div>
        </section>
      )}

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
