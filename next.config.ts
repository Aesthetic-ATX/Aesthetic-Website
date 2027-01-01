import type { NextConfig } from "next";
import { securityHeaders } from "./security";

/**
 * Old Wix URLs that Google has indexed. Each one lands on the page that now
 * covers the same ground, so search traffic and old links keep working.
 */
const wixRedirects = [
  { source: "/learn-more", destination: "/about" },
  { source: "/general-9", destination: "/visit" }, // "Weekend Service"
  // /events is a real page again (2026-10-19); the old Wix event pages land on it.
  { source: "/event-details/:slug", destination: "/events" },
  { source: "/what-s-coming-up", destination: "/" },
];

/* This site's own moved pages. /bible-study was live 2026-09-28 to 09-30 before the page
   was renamed Groups; /groups is the old Wix address too, so it now lands directly. */
const moved = [
  { source: "/bible-study", destination: "/groups" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,   // no need to tell a scanner what the site runs on
  /* AVIF first (about a third smaller than WebP), WebP for older browsers. Added 2026-10-19 so the
     taller 4:5 phone hero loads fast: 80% of visitors are on phones. */
  images: { formats: ["image/avif", "image/webp"] },
  /* The two font files never change under the same name, so browsers may keep them for a year
     (2026-12-30). A new version of a font needs a new file name. */
  headers() {
    return [
      { source: "/:path*", headers: securityHeaders({ dev: process.env.NODE_ENV === "development", https: !!process.env.VERCEL }) },
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  redirects() {
    return [...wixRedirects, ...moved].map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
