import { site } from "./site";

/**
 * The worship leader listing. John's copy, sent 2026-12-17. Only the house style changed:
 * sentence case, "9am to 1pm", "to" in ranges, and "Pastor" for "Lead Pastor" (the site's rule since
 * 2026-09-25; asked John whether a job listing should keep "Lead Pastor", awaiting his answer).
 * Shown while worshipLeadOn() in data/pages.ts is true.
 */
export const worshipLead = {
  title: "Worship leader",
  /** "Worship Leader" and "Paid" from the Instagram post of 2026-11-19 (user, 2026-12-17); John's listing said "Sunday Worship Lead". */
  kind: "Paid \u00b7 Part-time",
  intro:
    "We’re looking for someone to help lead our church in worship through singing on Sundays and to help shape the heart of our worship ministry. The role is about loving Jesus, serving people, and creating a worship experience that is simple, beautiful, and welcoming.",
  doing: [
    "Prayerfully choose three songs each week with our Pastor",
    "Lead worship vocally on Sundays",
    "Schedule and coordinate volunteer musicians",
    "Help grow and strengthen our volunteer band over time",
    "Meet monthly with the Pastor(s) for check-in and encouragement",
  ],
  being: [
    "You love Jesus and are growing in your faith",
    "You’re reliable, humble, and teachable",
    "You care about people new to faith",
    "You enjoy helping others use their gifts",
    "You consider Aesthetic your church home",
  ],
  /** A fact is one string, or several lines that each start on their own line. */
  facts: [
    /* Two lines (user, 2026-12-17): the Sunday hours sit whole on the second line instead of breaking mid-word. */
    { k: "Time", v: ["About 6 to 10 hours a week,", "including Sunday mornings (typically 9am to 1pm)"] },
    { k: "Season", v: "We’ll start with a 3-month season, then check in together on next steps" },
    { k: "Pay", v: "Compensation is discussed during the interview process" },
  ],
  close: "If this sounds like something that would give you life, we’d love to talk.",
  /** No forms until Phase 2, so applying is an email to the church inbox with the subject filled in. */
  applyHref: `mailto:${site.email}?subject=${encodeURIComponent("Worship leader")}`,
};
