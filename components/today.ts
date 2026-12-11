/**
 * Today in Austin as "YYYY-MM-DD", on the server (components/austin.ts is the browser's version).
 * Pages that use it are rebuilt hourly (revalidate = 3600 in app/layout.tsx), so date-driven blocks
 * appear and disappear within the hour without a deploy.
 *
 * PREVIEW_TODAY=2026-12-27 on a local `next start` previews another day. It is never set on Vercel.
 */
export function austinToday(): string {
  const preview = process.env.PREVIEW_TODAY;
  if (preview && /^\d{4}-\d\d-\d\d$/.test(preview)) return preview;
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
}
