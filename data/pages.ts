/** The Events page on or off, by the Austin date. Off when there is nothing to show (user, 2026-12-08);
 *  back on for the Week of Prayer & Fasting (user, 2026-12-11) from the day after the Christmas series
 *  ends until the week is over. Outside the window it leaves the menu, the footer and the sitemap, and
 *  /events sends visitors home. Add a window for the next event, or return true to keep it on.
 *  Opened early on 2026-12-16 for Revival: Holy Night (Dec 19), straight through to the fasting week. */
const windows = [{ from: "2026-12-16", to: "2027-01-10" }];
export const eventsPageOn = (today: string) => windows.some((w) => today >= w.from && today <= w.to);

/** The Sunday worship lead listing (/worship-lead), John's copy sent 2026-12-17. While it is open the
 *  page, its empty seat in the /about team and the footer's "We're hiring" link all show; outside the
 *  window they go and /worship-lead sends visitors to /about. When the role is filled, set `to` to
 *  that day. An empty `to` means no closing date yet. */
const worshipLeadWindow = { from: "2026-12-17", to: "" };
export const worshipLeadOn = (today: string) =>
  today >= worshipLeadWindow.from && (!worshipLeadWindow.to || today <= worshipLeadWindow.to);
