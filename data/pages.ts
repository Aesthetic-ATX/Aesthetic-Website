/** The Events page on or off, by the Austin date. Off when there is nothing to show (user, 2026-12-08);
 *  back on for the Week of Prayer & Fasting (user, 2026-12-11) from the day after the Christmas series
 *  ends until the week is over. Outside the window it leaves the menu, the footer and the sitemap, and
 *  /events sends visitors home. Add a window for the next event, or return true to keep it on. */
const windows = [{ from: "2026-12-21", to: "2027-01-10" }];
export const eventsPageOn = (today: string) => windows.some((w) => today >= w.from && today <= w.to);
