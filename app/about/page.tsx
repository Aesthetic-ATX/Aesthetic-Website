import Image from "next/image";
import { BeliefsWall } from "@/components/BeliefsWall";
import { MissionVision } from "@/components/MissionVision";
import { values, beliefsIntro } from "@/data/commitment";
import { metaFor } from "@/data/meta";
import { team } from "@/data/team";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { worshipLeadOn } from "@/data/pages";
import { worshipLead } from "@/data/roles";
import { austinToday } from "@/components/today";

export const metadata = metaFor("about");

export default function About() {
  return (
    <section className="sec page-about">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "clamp(36px,5vw,56px)" }}>
        <div className="split s-even">
          <div className="col">
            <span className="lbl">ABOUT</span>
            <h1 className="h1" style={{ fontSize: "clamp(40px,5.6vw,62px)" }}>
              We think God is better than the rumors.
            </h1>
          </div>
          <div className="col" style={{ gap: 20 }}>
            <p className="bl">
              Aesthetic exists to help people see the beauty of God in a way that feels real and
              personal.
            </p>
            <p className="bd">
              We believe many of the things people are drawn to in culture, including beauty, art,
              music, connection, and wonder, are reflections of the Creator himself. Our vision is a
              church where heaven meets culture, and where people can encounter God while still
              feeling fully human, fully seen, and deeply welcomed.
            </p>
          </div>
        </div>

        {/* The mission as a turning seal, the vision as a proofreader's correction. */}
        <MissionVision />

        {/* Values read like an order of service: one row each, name left, line right. */}
        <section className="values" aria-labelledby="values-title">
          <h2 className="lbl values-lbl" id="values-title">OUR VALUES</h2>
          <ol className="values-list">
            {values.map((v) => (
              <li key={v.name} className="value-row">
                <h3 className="value-name">{v.name}</h3>
                <p className="bl value-text">{v.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Beliefs as a wall with The Bible as the base stone; the panel reads up it. */}
        <section className="beliefs" aria-labelledby="beliefs-title">
          <h2 className="lbl" id="beliefs-title">OUR CORE BELIEFS</h2>
          <p className="bd beliefs-intro">{beliefsIntro}</p>
          <BeliefsWall />
        </section>

        <hr className="rule" />

        {/* Bio: one portrait, then the story. */}
        <div className="split s-bio">
          {/* Source: ~/Desktop/John's Bio Picture.jpeg (1169x1841), uncropped at the user's request
              (2026-09-25), so this frame is taller than the team's 3:4 portraits.
              Filename is versioned on every swap: a reused name leaves browsers on the cached copy. */}
          <div className="bio-photo">
            <Image
              src="/images/john-lee-v3.jpg"
              alt="Pastor John Lee in a white T-shirt, seated and smiling, looking off to one side"
              width={1169}
              height={1841}
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </div>
          <div className="col" style={{ gap: 16 }}>
            <span className="lbl">MEET OUR TEAM</span>
            <h2 className="h2" style={{ fontSize: "clamp(32px,4vw,44px)" }}>Pastor</h2>
            <hr className="rule" style={{ width: 180 }} />
            <p className="bd">
              John Lee wants to see the beauty of God and help other people see it
              too. That comes from Psalm 27:4, &ldquo;to gaze upon the beauty of the Lord.&rdquo;
            </p>
            {/* phones: the rest of the bio behind "Read more" (mobile-first pass, 2026-10-19) */}
            <Fold more="Read John's story">
            <p className="bd">
              John grew up in Baton Rouge, Louisiana, and surrendered his life to Jesus in his
              freshman dorm room at LSU. From there he studied economics at NYU&rsquo;s Stern School
              of Business, worked in New York, moved back home to Louisiana, and later went to Los
              Angeles, where he earned a Master of Divinity from Fuller Theological Seminary.
            </p>
            <p className="bd">
              Ordained in 2019, John has served in a range of ministry roles, including Guest Services
              and as a Grow Pastor leading Groups ministry at Gateway Church South Austin.
            </p>
            <p className="bd">
              He loves art and culture, and he believes the Church should be a place where people
              can come as they are and experience a God who is near and beautiful.
            </p>
            <p className="bd">
              He lives in Austin with his wife, Tori, and their two dogs, Avery and Gracie.
            </p>
            </Fold>
            <p className="bd" style={{ fontWeight: 700 }}>John Lee<br />Pastor</p>
          </div>
        </div>

        {/* Team bios alternate sides on desktop; the DOM keeps the picture first
            so phones always read picture, then story. */}
        {team.map((m) => (
          <div key={m.name} style={{ display: "contents" }}>
            <hr className="rule" />
            <div className={`split s-bio${m.photoSide === "right" ? " s-bio-flip" : ""}`}>
              <div className="bio-photo">
                <Image
                  src={m.photo.src}
                  alt={m.photo.alt}
                  width={m.photo.width}
                  height={m.photo.height}
                  sizes="(max-width: 900px) 100vw, 42vw"
                />
              </div>
              <div className="col" style={{ gap: 16 }}>
                <h2 className="h2" style={{ fontSize: "clamp(32px,4vw,44px)" }}>{m.role}</h2>
                <hr className="rule" style={{ width: 180 }} />
                <p className="bd">{m.bio[0]}</p>
                {m.bio.length > 1 && (
                  <Fold>
                    {m.bio.slice(1).map((para) => (
                      <p key={para.slice(0, 24)} className="bd">{para}</p>
                    ))}
                  </Fold>
                )}
                <p className="bd" style={{ fontWeight: 700 }}>{m.name}<br />{m.role}</p>
              </div>
            </div>
          </div>
        ))}

        {/* The open role as an empty seat at the end of the team, photo side right like Khary's,
            while data/pages.ts has the listing open (2026-12-17). */}
        {worshipLeadOn(austinToday()) && (
          <>
            <hr className="rule" />
            <div className="split s-bio s-bio-flip">
              {/* The Instagram hiring post (2026-11-19) rebuilt as type, so it stays sharp and readable:
                  sky wordmark on violet, white heading, the green bar, then the terms. The whole poster is the link. */}
              <Link href="/worship-leader" className="seat" aria-label="We're hiring a worship leader. Paid, part-time, 6 to 10 hours a week. Read about the role">
                <span className="seat-in">
                  <span className="sp seat-wm" aria-hidden="true">Aesthetic</span>
                  <span className="lbl seat-lbl" aria-hidden="true">WE&rsquo;RE HIRING</span>
                  <span className="seat-word" aria-hidden="true">Worship<br />Leader</span>
                  <span className="seat-bar" aria-hidden="true" />
                  <span className="seat-terms" aria-hidden="true">Paid &middot; Part-time<br />6 to 10 hours/week</span>
                </span>
              </Link>
              <div className="col" style={{ gap: 16 }}>
                <h2 className="h2" style={{ fontSize: "clamp(32px,4vw,44px)" }}>Worship Leader</h2>
                <hr className="rule" style={{ width: 180 }} />
                <p className="bd">{worshipLead.intro}</p>
                <Link href="/worship-leader" className="btn btn-o" style={{ alignSelf: "flex-start" }}>Read about the role</Link>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
